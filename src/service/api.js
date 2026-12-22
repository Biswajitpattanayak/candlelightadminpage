// src/service/api.js
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// ===== AUTH API =====
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/login/`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Login failed');
  }
};

// src/service/api.js - Add these functions with existing ones

// =============================================
// ===== SPECIAL DAYS API =====
// =============================================

/**
 * Get all special days
 * GET /admin-special-day-messages/
 */
export const getSpecialDays = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.get(
      `${API_URL}/admin-special-day-messages/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Get Special Days:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to fetch special days';
    throw new Error(errorMsg);
  }
};

/**
 * Create a special day
 * POST /create-special-day/
 */
export const createSpecialDay = async (formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/create-special-day/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Create Special Day:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to create special day';
    throw new Error(errorMsg);
  }
};

/**
 * Update a special day
 * PUT /admin-special-day-messages/{id}/
 */
export const updateSpecialDay = async (id, formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.put(
      `${API_URL}/admin-special-day-messages/${id}/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Update Special Day:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to update special day';
    throw new Error(errorMsg);
  }
};

/**
 * Delete a special day
 * DELETE /admin-special-day-messages/{id}/delete/
 */
export const deleteSpecialDay = async (id) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/admin-special-day-messages/${id}/delete/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Delete Special Day:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to delete special day';
    throw new Error(errorMsg);
  }
};



// src/service/api.js - Add these functions with existing ones..

// =============================================
// ===== SENTENCE OF DAY APIs =====
// =============================================

/**
 * Get all sentences
 * GET /admin-sentence-of-day/
 */
export const getSentences = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.get(
      `${API_URL}/admin-sentence-of-day/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Get Sentences:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to fetch sentences';
    throw new Error(errorMsg);
  }
};

/**
 * Create a sentence
 * POST /create-sentence-of-day/
 */
export const createSentenceOfDay = async (formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/create-sentence-of-day/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Create Sentence:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to create sentence';
    throw new Error(errorMsg);
  }
};

/**
 * Update a sentence
 * PUT /admin-sentence-of-day/{id}/
 */
export const updateSentence = async (id, formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.put(
      `${API_URL}/admin-sentence-of-day/${id}/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Update Sentence:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to update sentence';
    throw new Error(errorMsg);
  }
};

/**
 * Delete a sentence
 * DELETE /admin-sentence-of-day/{id}/delete/
 */
export const deleteSentence = async (id) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/admin-sentence-of-day/${id}/delete/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Delete Sentence:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to delete sentence';
    throw new Error(errorMsg);
  }
};


// Get top students
export const getTopStudents = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.get(
      `${API_URL}/top-students/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to fetch top students');
  }
};

// ===== STUDENTS API =====

// GET all students
export const getAdminStudents = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.get(
      `${API_URL}/admin-students/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to fetch students');
  }
};

// PUT - Update student by ID
export const updateStudent = async (studentId, formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.put(
      `${API_URL}/admin-students/${studentId}/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to update student');
  }
};

// DELETE - Delete student by ID
export const deleteStudent = async (studentId) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/admin-students/${studentId}/delete/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to delete student');
  }
};



// ===== TEACHER APPROVALS API =====

// GET all teachers
export const getAdminTeachers = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.get(
      `${API_URL}/admin-teachers/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    // Return the data array from the response
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to fetch teachers');
  }
};


export const updateTeacher = async (teacherId, formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.put(
      `${API_URL}/admin-teacher/${teacherId}/edit/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to update teacher');
  }
};

// DELETE teacher by ID
export const deleteTeacher = async (teacherId) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/admin-teacher/${teacherId}/delete/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to delete teacher');
  }
};

// Approve teacher
export const approveTeacher = async (teacherId) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/teacher-verification/`,
      {
        user_id: teacherId,
        teacher_verification_status: 'Approved'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to approve teacher');
  }
};

// Reject teacher - using teacher-verification endpoint
export const rejectTeacher = async (teacherId) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/teacher-verification/`,
      {
        user_id: teacherId,
        teacher_verification_status: 'Rejected'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to reject teacher');
  }
};


// =============================================
// ===== BOARD MANAGEMENT APIs =====
// =============================================

/**
 * Get all education boards
 * GET /education-boards/
 */
export const getBoards = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.get(
      `${API_URL}/education-boards/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Get Boards:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to fetch boards');
  }
};


export const addBoard = async (boardName) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/add-education-board/`,
      {
        board_name: boardName,
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Add Board:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to add board');
  }
};


export const editBoard = async (id, boardName) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.put(
      `${API_URL}/edit-education-board/${id}/`,
      {
        board_name: boardName,
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Edit Board:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to edit board');
  }
};


export const deleteBoard = async (id) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/delete-education-board/${id}/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Delete Board:', error);
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to delete board');
  }
};

// src/service/api.js - Fix the addClass function

// =============================================
// ===== CLASS MANAGEMENT APIs =====
// =============================================

/**
 * Get all classes for a specific board
 * GET /get-all-classes/?board_id={boardId}
 * @param {number} boardId - Board ID
 */
/**
 * Get all classes for a specific board
 * GET /get-all-classes/?board_id={boardId}
 * @param {number} boardId - Board ID
 */
export const getClasses = async (boardId) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    // ✅ Check if token exists
    if (!token) {
      console.error('❌ No access token found in localStorage');
      throw new Error('Authentication token not found. Please login again.');
    }
    
    console.log('🔑 Token being used:', token ? 'Present ✅' : 'Missing ❌');
    console.log('📡 Calling API:', `${API_URL}/get-all-classes/?board_id=${boardId}`);
    
    const response = await axios.get(
      `${API_URL}/get-all-classes/?board_id=${boardId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    console.log('✅ Classes response:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ API Error - Get Classes:', error);
    console.error('❌ Error response:', error.response?.data);
    
    // ✅ Better error handling
    if (error.response?.status === 401) {
      throw new Error('Your session has expired. Please login again.');
    }
    
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to fetch classes';
    throw new Error(errorMsg);
  }

};

/**
 * Add a new class to a board (with image upload)
 * POST /add-class/
 * @param {FormData} formData - Form data with board_id, name, image
 */
export const addClass = async (formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    // ✅ IMPORTANT: Don't set Content-Type header for FormData
    // Browser will set it automatically with boundary
    const response = await axios.post(
      `${API_URL}/add-class/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          // ❌ DO NOT set 'Content-Type': 'multipart/form-data' manually
          // ✅ Let browser set it automatically
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Add Class:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to add class';
    throw new Error(errorMsg);
  }
};

// src/service/api.js - Edit Class function

/**
 * Edit a class
 * PUT /edit-class/{id}/
 * @param {number} id - Class ID
 * @param {Object} data - { name: string }
 */
export const editClass = async (id, data) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    // ✅ API expects: { name: "new name" }
    const response = await axios.put(
      `${API_URL}/edit-class/${id}/`,
      data,  // { name: "new dj" }
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Edit Class:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to edit class';
    throw new Error(errorMsg);
  }
};
/**
 * Delete a class
 * DELETE /delete-class/{id}/
 * @param {number} id - Class ID
 */
export const deleteClass = async (id) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/delete-class/${id}/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Delete Class:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to delete class';
    throw new Error(errorMsg);
  }
};


// src/service/api.js - Add these functions at the end

// =============================================
// ===== SUBJECT MANAGEMENT APIs =====
// =============================================

/**
 * Get all subjects (with optional class filter)
 * GET /get-all-subjects/?class_id={classId}
 * @param {number} classId - Optional class ID to filter
 */
/**
 * Get all subjects with board and class info
 * GET /get-all-subjects/?board_id={boardId}&class_id={classId}
 * @param {Object} params - { board_id, class_id }
 */
export const getSubjects = async (params = {}) => {
  try {
    const token = localStorage.getItem('accessToken');
    if (!token) throw new Error('Please login again');
    
    const queryParams = new URLSearchParams();
    if (params.board_id) queryParams.append('board_id', params.board_id);
    if (params.class_id) queryParams.append('class_id', params.class_id);
    
    const url = queryParams.toString() 
      ? `${API_URL}/get-all-subjects/?${queryParams}`
      : `${API_URL}/get-all-subjects/`;
    
    const response = await axios.get(url, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    return response.data;
  } catch (error) {
    console.error('Get Subjects Error:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch subjects');
  }
};

/**
 * Add a new subject
 * POST /add-subject/
 * @param {FormData} formData - Form data with name, class_id, image
 */
export const addSubject = async (formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/add-subject/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          // ❌ DO NOT set Content-Type manually for FormData
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Add Subject:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to add subject';
    throw new Error(errorMsg);
  }
};

/**
 * Edit a subject
 * PUT /edit-subject/{id}/
 * @param {number} id - Subject ID
 * @param {Object} data - { name: string }
 */
export const editSubject = async (id, data) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.put(
      `${API_URL}/edit-subject/${id}/`,
      data,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Edit Subject:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to edit subject';
    throw new Error(errorMsg);
  }
};

/**
 * Delete a subject
 * DELETE /delete-subject/{id}/
 * @param {number} id - Subject ID
 */
export const deleteSubject = async (id) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.delete(
      `${API_URL}/delete-subject/${id}/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Delete Subject:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to delete subject';
    throw new Error(errorMsg);
  }
};




export const getSlokas = async () => {
  try {
    const token = localStorage.getItem("accessToken");
    
    const response = await axios.get(
      `${API_URL}/admin-slokas/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching slokas:", error);
    throw error;
  }
};

/**
 * Create a new sloka
 * POST /create-sloka/
 */
export const createSloka = async (data) => {
  try {
    const token = localStorage.getItem("accessToken");
    
    const response = await axios.post(
      `${API_URL}/create-sloka/`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error("❌ Error creating sloka:", error);
    throw error;
  }
};

/**
 * Update a sloka
 * PUT /edit-sloka/{id}/
 */
export const updateSloka = async (id, data) => {
  try {
    const token = localStorage.getItem("accessToken");
    
    const response = await axios.put(
      `${API_URL}/edit-sloka/${id}/`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error("❌ Error updating sloka:", error);
    throw error;
  }
};

/**
 * Delete a sloka
 * DELETE /delete-sloka/{id}/
 */
export const deleteSloka = async (id) => {
  try {
    const token = localStorage.getItem("accessToken");
    
    const response = await axios.delete(
      `${API_URL}/delete-sloka/${id}/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error("❌ Error deleting sloka:", error);
    throw error;
  }
};



// =============================================
// ===== TOP TEACHERS API =====
// =============================================

/**
 * Get Top 10 teachers (ranked by total uploads)
 * GET /top-five-teachers/
 */
export const getTopTeachers = async () => {
  try {
    const token = localStorage.getItem('accessToken');

    const response = await axios.get(
      `${API_URL}/top-five-teachers/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('API Error - Get Top Teachers:', error);
    const errorMsg =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Failed to fetch top teachers';
    throw new Error(errorMsg);
  }
};


// =============================================
// ===== INSPIRATION OF THE DAY APIs (ADMIN) =====
// =============================================

/**
 * Get ALL inspirations (Admin panel ke liye)
 * GET /inspiration/
 */
export const getInspirations = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    
    // Bina date ke call, saara data ek saath aayega
    const response = await axios.get(
      `${API_URL}/inspiration/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Get Inspirations:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to fetch inspirations';
    throw new Error(errorMsg);
  }
};

/**
 * Create a new inspiration
 * POST /inspiration/create/
 */
export const createInspiration = async (formData) => {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await axios.post(
      `${API_URL}/inspiration/create/`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('API Error - Create Inspiration:', error);
    const errorMsg = error.response?.data?.message || 
                     error.response?.data?.error || 
                     'Failed to create inspiration';
    throw new Error(errorMsg);
  }
};



// new ---------------------------

export const allClassFetch = async (search = '') => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await axios.get(`${API_URL}/class/?search=${search}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return response;
  } catch (error) {
    console.error('API Error - allClassFetch:', error);
    throw error;
  }
};

export const getBoardsForUpload = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await axios.get(`${API_URL}/education-boards/`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return response;
  } catch (error) {
    console.error('API Error - getBoardsForUpload:', error);
    throw error;
  }
};

export const getClassesByBoard = async (boardName) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await axios.get(
      `${API_URL}/classes-by-board/?board_name=${boardName}`,
      { headers: token ? { Authorization: `Bearer ${token}` } : {} }
    );
    return response;
  } catch (error) {
    console.error('API Error - getClassesByBoard:', error);
    throw error;
  }
};

export const getSubjectsForUpload = async (boardName, className) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await axios.get(`${API_URL}/subjects/`, {
      params: { board_name: boardName, class_name: className },
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return response;
  } catch (error) {
    console.error('API Error - getSubjectsForUpload:', error);
    throw error;
  }
};

export const addChapter = async (subjectId, chapterName) => {
  try {
    const token = localStorage.getItem('accessToken');
    const formData = new FormData();
    formData.append('subject_id', subjectId);
    formData.append('name', chapterName);
    const response = await axios.post(`${API_URL}/add-chapter/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.error('API Error - addChapter:', error);
    throw error;
  }
};

export const uploadQuestions = async ({ id, payload }) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await axios.post(
      `${API_URL}/add_question/${id}/`,
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error) {
    console.error('API Error - uploadQuestions:', error);
    throw error;
  }
};

// ============================================================
// 🆕 BULK UPLOAD (Web — File object direct)
// ============================================================
export const uploadBulkQuestions = async ({
  id,
  subject,
  chapter_id,
  file,
}) => {
  try {
    const token = localStorage.getItem('accessToken');

    const formData = new FormData();
    formData.append('subject', String(subject));
    formData.append('chapter_id', String(chapter_id));
    // ✅ Web: File object direct append (RN-style {uri,name,type} nahi)
    formData.append('file', file);

    console.log('🚀 BULK UPLOAD →', {
      id,
      subject,
      chapter_id,
      file_name: file?.name,
      file_size: file?.size,
    });

    const response = await axios.post(
      `${API_URL}/uploadquestion/${id}/`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log('✅ BULK UPLOAD RESPONSE:', response.data);
    return response;
  } catch (error) {
    console.error(
      '❌ BULK UPLOAD API ERROR:',
      error.response?.data || error.message
    );
    throw error;
  }
};