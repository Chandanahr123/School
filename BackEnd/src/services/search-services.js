import School from "../models/school-model.js";

export const searchSchoolsService = async ({ search, boards, cities, state, page, limit }) => {
  const boardArrays = boards ? (Array.isArray(boards) ? boards : boards.split(",")) : [];
  const stateArray = state ? (Array.isArray(state) ? state : state.split(",")) : [];
  const cityArray = cities ? (Array.isArray(cities) ? cities : cities.split(",")) : [];

  const validBoards = [
    'CBSE','ICSE','CISCE','NIOS','SSC','IGCSE','IB','KVS','JNV','DBSE','MSBSHSE','UPMSP','KSEEB',
    'WBBSE','GSEB','RBSE','BSEB','PSEB','BSE','SEBA','MPBSE','STATE','OTHER'
  ];

  const invalidBoards = boardArrays.filter(s => !validBoards.includes(s));
  if (invalidBoards.length > 0) {
    throw { status: 400, message: `Invalid stream(s): ${invalidBoards.join(", ")}. Allowed: ${validBoards.join(", ")}` };
  }

  let query = {};
  if (search && search.trim() !== "") {
    query.name = { $regex: new RegExp(search, "i") };
  }
  if (boardArrays.length > 0) query.board = { $in: boardArrays };
  if (cityArray.length > 0) query.city = { $in: cityArray };
  if (stateArray.length > 0) query.state = { $in: stateArray };

  const skip = (page - 1) * limit;

  const schools = await School.find(query).skip(skip).limit(limit);
  const total = await School.countDocuments(query);

  let sorted = schools;
  if (search && search.trim() !== "") {
    const searchLower = search.toLowerCase();
    sorted = schools.sort((a, b) => {
      const aName = (a.name || "").toLowerCase();
      const bName = (b.name || "").toLowerCase();
      if (aName.startsWith(searchLower)) return -1;
      if (bName.startsWith(searchLower)) return 1;
      return 0;
    });
  }

  return {
    data: sorted,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getFilterOptionsService = async () => {
  try {
    // Get unique boards
    const boards = await School.distinct('board');
    
    // Get unique states
    const states = await School.distinct('state');
    
    // Get unique cities
    const cities = await School.distinct('city');
    
    return {
      boards: boards.filter(board => board && board.trim() !== ''),
      states: states.filter(state => state && state.trim() !== ''),
      cities: cities.filter(city => city && city.trim() !== '')
    };
  } catch (error) {
    throw { status: 500, message: 'Error fetching filter options', error: error.message };
  }
};

export const getSchoolsForComparisonService = async (schoolIds) => {
  try {
    if (!Array.isArray(schoolIds) || schoolIds.length === 0) {
      throw { status: 400, message: 'School IDs are required' };
    }

    if (schoolIds.length > 4) {
      throw { status: 400, message: 'Maximum 4 schools can be compared' };
    }

    const schools = await School.find({ _id: { $in: schoolIds } });
    
    if (schools.length !== schoolIds.length) {
      throw { status: 404, message: 'One or more schools not found' };
    }

    return schools;
  } catch (error) {
    if (error.status) {
      throw error;
    }
    throw { status: 500, message: 'Error fetching schools for comparison', error: error.message };
  }
};