import mongoose from 'mongoose';

const SchoolSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  board: {
    type: String, required: true, enum: [
      'CBSE',
      'ICSE',
      'CISCE',
      'NIOS',
      'SSC',
      'IGCSE',
      'IB',
      'KVS',
      'JNV',
      'DBSE',
      'MSBSHSE',
      'UPMSP',
      'KSEEB',
      'WBBSE',
      'GSEB',
      'RBSE',
      'BSEB',
      'PSEB',
      'BSE',
      'SEBA',
      'MPBSE',
      'STATE',
      'OTHER'
    ]
  },
  state: { type: String, required: true },
  city: { type: String, required: true },
  schoolMode: { type: String, required: true, enum: ['convent', 'private', 'government'] },
  genderType: { type: String, required: true, enum: ['boy', 'girl', 'co-ed'] },
  shifts: { type: [String], required: true, enum: ['morning', 'afternoon', 'night school'] },
  feeRange: {
    type: String, required: true, enum: [
      "1000 - 10000",
      "10000 - 25000",
      "25000 - 50000",
      "50000 - 75000",
      "75000 - 100000",
      "1 Lakh - 2 Lakh",
      "2 Lakh - 3 Lakh",
      "3 Lakh - 4 Lakh",
      "4 Lakh - 5 Lakh",
      "More than 5 Lakh"
    ]
  },
  rank:{type:String,required:false},
  address:{type:String,required:false},
  pinCode:{type:Number,required:false},
  upto: { type: String, required: true },
  email: { type: String, required: true },
  mobileNo: { type: String, required: true },
  specialist: { type: [String], required: false },
  tags: { type: [String], required: false },
  website: { type: String, required: false },
  status: { type: String, required: true, enum: ['pending', 'rejected', 'accepted'], default: "pending" },
  languageMedium: { type: [String], required: true },
  transportAvailable: { type: String, required: false, enum: ['yes', 'no'] },

  photos: [{
    url: String,
    publicId: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  videos: {
    url: String,
    publicId: String,
    uploadedAt: { type: Date, default: Date.now }
  },
  
  // Amenities and Activities
  predefinedAmenities: [{ type: String }],
  customAmenities: { type: String },
  activities: [{
    type: String,
    enum: [
      'Focusing on Academics',
      'Focuses on Practical Learning',
      'Focuses on Theoretical Learning',
      'Empowering in Sports',
      'Empowering in Arts',
      'Special Focus on Mathematics',
      'Special Focus on Science',
      'Special Focus on Physical Education',
      'Leadership Development',
      'STEM Activities',
      'Cultural Education',
      'Technology Integration',
      'Environmental Awareness'
    ]
  }],
  
  // Alumni Information
  famousAlumnies: [{
    name: String,
    profession: String
  }],
  topAlumnies: [{
    name: String,
    percentage: String
  }],
  otherAlumnies: [{
    name: String,
    percentage: String
  }],
  
  // Additional fields for comprehensive search and profiles
  ownership: { type: String, enum: ['Private', 'Government', 'Private Aided', 'Convent'], default: 'Private' },
  yearOfEstablishment: { type: Number },
  campusSize: { type: String }, // e.g., "2 acres", "5000 sq ft"
  campusType: { type: String, enum: ['Urban', 'Suburban', 'Rural'], default: 'Urban' },
  
  // Academic Information
  classesOffered: [{ type: String }], // e.g., ["Nursery", "LKG", "UKG", "1", "2", "3", "4", "5"]
  academicSession: { type: String, default: 'April to March' }, // e.g., "April to March", "June to May"
  studentFacultyRatio: { type: String }, // e.g., "15:1"
  schoolFormat: { type: String, enum: ['Day School', 'Boarding School', 'Day-cum-Boarding'], default: 'Day School' },
  
  // Fee Structure
  totalCostNewAdmission: { type: Number }, // Total cost for new admission
  monthlyCost: { type: Number }, // Monthly fee
  feeStructure: [{
    class: String, // e.g., "Pre-Nursery", "Nursery", "LKG"
    type: String, // e.g., "Tuition Fee", "Development Fee", "Transport Fee"
    amount: Number,
    frequency: { type: String, enum: ['Monthly', 'Quarterly', 'Yearly', 'One-time'], default: 'Monthly' }
  }],
  
  // Admission Information
  admissionProcess: { type: String, enum: ['Open', 'Ongoing', 'Closed'], default: 'Open' },
  admissionDates: [{
    event: String, // e.g., "Application Start", "Last Date", "Interview", "Result"
    date: Date,
    action: String // e.g., "Apply Now", "View Details"
  }],
  admissionCriteria: {
    ageQualification: String,
    studentInteraction: String,
    parentInteraction: String,
    formAdmission: String,
    formPayment: String,
    writtenTest: String,
    documentsRequired: [String],
    scholarshipEligibility: String
  },
  
  // Detailed Facilities
  facilities: {
    classroom: [String], // e.g., ["Smart Boards", "Air Conditioned", "Projector"]
    boarding: [String], // e.g., ["Separate Hostels", "Dining Hall", "Common Room"]
    infrastructure: [String], // e.g., ["Library", "Computer Lab", "Science Lab"]
    lab: [String], // e.g., ["Physics Lab", "Chemistry Lab", "Biology Lab", "Computer Lab"]
    safetySecurity: [String], // e.g., ["CCTV", "Security Guards", "Fire Safety"]
    sportFitness: [String], // e.g., ["Basketball Court", "Swimming Pool", "Gym"]
    extraCurricular: [String], // e.g., ["Music", "Dance", "Art", "Drama"]
    advancedFacilities: [String], // e.g., ["Robotics Lab", "3D Printing", "AI Lab"]
    disabledFriendly: [String] // e.g., ["Wheelchair Access", "Ramps", "Special Needs Support"]
  },
  
  // Location and Distance
  coordinates: {
    latitude: Number,
    longitude: Number
  },
  distanceFromCity: { type: Number }, // in km
  
  // Contact Information
  website: { type: String },
  contactInfo: {
    phone: String,
    email: String,
    address: String,
    pincode: Number
  }
  
}, { timestamps: true });

const School = mongoose.model('schools', SchoolSchema);
export default School;
