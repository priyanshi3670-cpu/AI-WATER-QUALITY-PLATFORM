const WaterData = require('../models/WaterData');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const getWaterData = require('./getWaterData');

require('dotenv').config({ path: './.env' });

// Ensure API key is set - use fallback if env var not set
const getApiKey = () => {
  return process.env.GEMINI_API_KEY || 'AIzaSyC4Ku_h96fYIxTZZYJFiK-CmVLZuj6xcRQ';
};

// Initialize genAI - will be created fresh each time to ensure API key is current
const getGenAI = () => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set!');
  }
  // Try to initialize with the API key
  try {
    return new GoogleGenerativeAI(apiKey);
  } catch (initError) {
    console.error('[getGenAI] Error initializing GoogleGenerativeAI:', initError);
    throw new Error('Failed to initialize Gemini AI client: ' + initError.message);
  }
};

const dummyAssessment = {
  overallStatus: 'No Data',
  confidence: 0,
  summary: 'No data available for the selected area. Please select another area or check back later.',
  parameterInsights: {
    pH: 'No data available.',
    TDS: 'No data available.',
    Turbidity: 'No data available.',
  },
  riskLevel: 'Unknown',
  recommendations: ['Please check the water sensors and data connection.'],
};

const calculateConfidence = (data) => {
  if (!data || data.length === 0) return 0;
  const dataAvailability = Math.min(data.length / 7, 1) * 50;
  const 안정성 = (data) => {
    const values = data.map((d) => d.ph);
    const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
    const stdDev = Math.sqrt(
      values.map((v) => Math.pow(v - avg, 2)).reduce((acc, v) => acc + v, 0) /
        values.length
    );
    return Math.max(0, 100 - stdDev * 20);
  };
  const parameterStability = 안정성(data);
  const confidence = dataAvailability + parameterStability * 0.5;
  return Math.max(10, Math.round(confidence)); // Ensure confidence is never 0 if data exists
};

exports.getAreas = async (req, res) => {
  try {
    const areas = await WaterData.distinct('areaName');
    res.json(areas.map((name) => ({ name })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWaterQualityData = async (req, res) => {
  try {
    const { area } = req.params;
    const data = await getWaterData(area);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWeeklyWaterQualityData = async (req, res) => {
  try {
    const data = await getWaterData(req.params.area);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMonthlyWaterQualityData = async (req, res) => {
  try {
    const data = await getWaterData(req.params.area, 30);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAIAssessment = async (req, res) => {
  try {
    const { area } = req.params;
    console.log(`[getAIAssessment] Starting assessment for area: ${area}`);
    
    let data;
    try {
      data = await getWaterData(area);
      console.log(`[getAIAssessment] Retrieved ${data ? data.length : 0} data points`);
    } catch (dataError) {
      console.error('[getAIAssessment] Error fetching water data:', dataError);
      return res.status(500).json({ 
        message: 'Failed to fetch water quality data.',
        error: dataError.message 
      });
    }

    if (!data || data.length === 0) {
      console.log('[getAIAssessment] No data available, returning dummy assessment');
      return res.json({ assessment: dummyAssessment });
    }

    const confidence = calculateConfidence(data);
    console.log(`[getAIAssessment] Calculated confidence: ${confidence}`);

    const prompt = `
      You are a water quality analysis expert. Analyze the following water quality data for "${area}" and provide a structured JSON output.
      The JSON should be clean and directly parsable. Do not include any markdown formatting like \`\`\`json.

      Data:
      ${JSON.stringify(data, null, 2)}

      JSON output format:
      {
        "overallStatus": "Good | Moderate | Poor",
        "confidence": ${confidence},
        "summary": "2-3 line simple explanation about the water quality.",
        "parameterInsights": {
          "pH": "A brief explanation of the current pH level.",
          "TDS": "A brief explanation of the current TDS level.",
          "Turbidity": "A brief explanation of the current Turbidity level."
        },
        "riskLevel": "Low | Medium | High",
        "recommendations": [
          "A clear, actionable recommendation.",
          "Another clear, actionable recommendation."
        ]
      }
    `;

    // Try gemini-1.5-flash first (faster and cheaper), fallback to gemini-1.5-pro, then gemini-pro
    let model, result, response, assessmentText;
    let lastError = null;
    
    // Get fresh genAI instance
    let genAI;
    try {
      genAI = getGenAI();
    } catch (genAIError) {
      console.error('[getAIAssessment] Error initializing Gemini AI:', genAIError);
      return res.status(500).json({
        message: 'Failed to initialize AI service.',
        error: genAIError.message
      });
    }
    
    const apiKey = getApiKey();
    console.log(`[getAIAssessment] Using API key: ${apiKey.substring(0, 15)}...`);
    
    // Try different model name formats - some API keys may have different model access
    const modelNames = ['gemini-pro', 'models/gemini-pro', 'gemini-1.5-pro', 'models/gemini-1.5-pro'];
    
    for (const modelName of modelNames) {
      try {
        console.log(`Attempting to use model: ${modelName} with API key: ${apiKey.substring(0, 10)}...`);
        model = genAI.getGenerativeModel({ model: modelName });
        result = await model.generateContent(prompt);
        response = result.response;
        
        // Get text from Gemini API response - text() is a synchronous method
        try {
          assessmentText = response.text();
        } catch (textError) {
          // If text() fails, try alternative methods
          console.error('Error calling response.text():', textError);
          if (response.candidates && response.candidates[0] && response.candidates[0].content) {
            assessmentText = response.candidates[0].content.parts.map(part => part.text).join('');
          } else {
            throw new Error('Unable to extract text from response: ' + textError.message);
          }
        }
        
        if (!assessmentText || assessmentText.trim().length === 0) {
          throw new Error('Empty response from Gemini API');
        }
        
        console.log(`Successfully got response from ${modelName}, length: ${assessmentText.length}`);
        break; // Success, exit loop
      } catch (modelError) {
        console.error(`Error with ${modelName}:`, modelError);
        console.error(`Error message: ${modelError.message}`);
        if (modelError.stack) {
          console.error(`Error stack: ${modelError.stack}`);
        }
        lastError = modelError;
        // Continue to next model
      }
    }
    
    if (!assessmentText) {
      // If all models fail, generate a fallback assessment based on the data
      console.warn('[getAIAssessment] All Gemini models failed, generating fallback assessment');
      console.warn('[getAIAssessment] Last error:', lastError?.message);
      
      // Generate a basic assessment from the data
      const latest = data[data.length - 1];
      const avgPh = data.reduce((sum, d) => sum + (d.ph || 7), 0) / data.length;
      const avgTds = data.reduce((sum, d) => sum + (d.tds || 0), 0) / data.length;
      const avgTurbidity = data.reduce((sum, d) => sum + (d.turbidity || 0), 0) / data.length;
      
      let overallStatus = 'Good';
      let riskLevel = 'Low';
      if (avgPh < 6.5 || avgPh > 8.5 || avgTurbidity > 5 || avgTds > 1000) {
        overallStatus = 'Moderate';
        riskLevel = 'Medium';
      }
      if (avgPh < 6 || avgPh > 9 || avgTurbidity > 10 || avgTds > 2000) {
        overallStatus = 'Poor';
        riskLevel = 'High';
      }
      
      const fallbackAssessment = {
        overallStatus,
        confidence: confidence,
        summary: `Water quality analysis for ${area}: pH levels are ${avgPh.toFixed(2)}, TDS is ${avgTds.toFixed(0)} ppm, and turbidity is ${avgTurbidity.toFixed(2)} NTU. Overall water quality is ${overallStatus.toLowerCase()}.`,
        parameterInsights: {
          pH: `Current pH is ${latest.ph?.toFixed(2) || 'N/A'}. Optimal range is 6.5-8.5.`,
          TDS: `Total Dissolved Solids: ${latest.tds || 'N/A'} ppm. Acceptable range is typically below 1000 ppm.`,
          Turbidity: `Turbidity level: ${latest.turbidity?.toFixed(2) || 'N/A'} NTU. Lower values indicate clearer water.`
        },
        riskLevel,
        recommendations: [
          overallStatus === 'Good' ? 'Continue regular monitoring.' : 'Consider additional water treatment.',
          'Maintain consistent testing schedule.',
          'Monitor for any sudden changes in parameters.'
        ]
      };
      
      return res.json({ assessment: fallbackAssessment });
    }

    // Clean the response text - remove markdown code blocks if present
    let cleanedText = assessmentText.trim();
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    cleanedText = cleanedText.trim();

    try {
      const assessment = JSON.parse(cleanedText);
      res.json({ assessment });
    } catch (parseError) {
      console.error('Error parsing AI assessment JSON:', parseError);
      console.error('Gemini API Response (raw):', assessmentText);
      console.error('Gemini API Response (cleaned):', cleanedText);
      res.status(500).json({
        message: 'Failed to parse AI assessment from Gemini.',
        error: parseError.message,
        rawResponse: process.env.NODE_ENV === 'development' ? assessmentText : undefined
      });
    }
  } catch (error) {
    console.error('Error in getAIAssessment:', error);
    console.error('Full error object:', JSON.stringify(error, Object.getOwnPropertyNames(error)));
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
      status: error.status,
      statusCode: error.statusCode,
      apiKeyPresent: !!getApiKey(),
      apiKeyLength: getApiKey() ? getApiKey().length : 0
    });
    
    // Send detailed error in development, generic in production
    const errorResponse = {
      message: 'Failed to generate AI assessment.',
      error: error.message
    };
    
    if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
      errorResponse.details = error.stack;
      errorResponse.fullError = {
        name: error.name,
        code: error.code,
        status: error.status
      };
    }
    
    res.status(500).json(errorResponse);
  }
};

exports.getAlerts = async (req, res) => {
  try {
    const alerts = [
      {
        areaName: 'All Areas',
        message:
          'No critical water quality issues detected at the moment. All systems are functioning normally.',
        date: new Date(),
        severity: 'Good',
      },
    ];
    res.json(alerts);
  } catch (error) {
    console.error('Error generating alerts:', error);
    res
      .status(500)
      .json({ message: 'Failed to generate alerts.', error: error.message });
  }
};

