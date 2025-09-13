import { searchSchoolsService, getFilterOptionsService, getSchoolsForComparisonService } from '../services/search-services.js';

// Search schools with filters
export const searchSchools = async (req, res) => {
  try {
    const filters = req.query;
    
    // Convert string arrays to actual arrays
    Object.keys(filters).forEach(key => {
      if (typeof filters[key] === 'string' && filters[key].includes(',')) {
        filters[key] = filters[key].split(',');
      }
    });

    const result = await searchSchoolsService(filters);
    
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Search schools controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching schools',
      error: error.message
    });
  }
};

// Get filter options
export const getFilterOptions = async (req, res) => {
  try {
    const options = await getFilterOptionsService();
    
    res.status(200).json({
      success: true,
      data: options
    });
  } catch (error) {
    console.error('Get filter options controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting filter options',
      error: error.message
    });
  }
};

// Get schools for comparison
export const getSchoolsForComparison = async (req, res) => {
  try {
    const { schoolIds } = req.body;
    
    if (!schoolIds || !Array.isArray(schoolIds) || schoolIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'School IDs are required'
      });
    }

    if (schoolIds.length > 4) {
      return res.status(400).json({
        success: false,
        message: 'Maximum 4 schools can be compared'
      });
    }

    const schools = await getSchoolsForComparisonService(schoolIds);
    
    res.status(200).json({
      success: true,
      data: schools
    });
  } catch (error) {
    console.error('Get schools for comparison controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting schools for comparison',
      error: error.message
    });
  }
};