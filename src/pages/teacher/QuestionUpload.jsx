// src/pages/QuestionUpload.jsx
import React, { useEffect, useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  PlusCircleIcon,
  TrashIcon,
  XMarkIcon,
  CheckIcon,
  DocumentArrowUpIcon,
} from '@heroicons/react/24/outline';

import {
  uploadQuestions,
  uploadBulkQuestions,
  getBoardsForUpload as getBoards,
  getClassesByBoard,
  getSubjectsForUpload as getSubjects,
  allClassFetch,
  addChapter,
} from '../../service/api';

const getFromStorage = (key) => {
  const v = localStorage.getItem(key);
  if (v) return v;
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

export default function QuestionUpload() {
  const [questions, setQuestions] = useState([]);
  const [classData, setClassData] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [subjectData, setSubjectData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);

  // chapter
  const [chapterName, setChapterName] = useState('');
  const [chapterId, setChapterId] = useState(null);

  const [questionData, setQuestionData] = useState({
    question: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correct_answer: '',
    subject: null,
  });

  // toast
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success', duration = 2500) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), duration);
  };

  // success banner — stays on page, auto dismiss after 6s
  const [successMessage, setSuccessMessage] = useState(null);
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 6000);
  };

  const fileInputRef = useRef(null);
  const previewInputRef = useRef(null);

  useEffect(() => {
    openBottomSheet();
    getClasses();
    fetchBoards();
    // eslint-disable-next-line
  }, []);

  // ---------------- API calls ----------------
  const fetchBoards = async () => {
    try {
      const response = await getBoards();
      if (response.data?.status === true) setBoards(response.data.data || []);
      else setBoards(response.data || []);
    } catch {
      setBoards([]);
    }
  };

  const fetchClassesByBoard = async (boardName) => {
    try {
      const response = await getClassesByBoard(boardName);
      if (response.data?.status === true) setClassData(response.data.data || []);
      else setClassData(response.data || []);
    } catch {
      setClassData([]);
    }
  };

  const fetchSubjectsByBoardClass = async (boardName, className) => {
    try {
      const response = await getSubjects(boardName, className);
      if (response.data?.status === true) setSubjectData(response.data.data || []);
      else setSubjectData(response.data || []);
    } catch {
      setSubjectData([]);
    }
  };

  const getClasses = async () => {
    try {
      const response = await allClassFetch('');
      if (response.status === 200) setClassData(response.data);
    } catch {}
  };

  // ---------------- selection handlers ----------------
  const handleBoardSelection = (boardId) => {
    if (!boardId) {
      setSelectedBoard(null);
      setSelectedClass(null);
      setSelectedSubject(null);
      setClassData([]);
      setSubjectData([]);
      return;
    }
    const board = boards.find((b) => String(b.id) === String(boardId));
    if (board) {
      setSelectedBoard(board);
      setSelectedClass(null);
      setSelectedSubject(null);
      setClassData([]);
      setSubjectData([]);
      fetchClassesByBoard(board.board_name || board.name);
    }
  };

  const handleClassSelection = (classId) => {
    if (!classId) {
      setSelectedClass(null);
      setSelectedSubject(null);
      setSubjectData([]);
      return;
    }
    const classItem = classData.find((c) => String(c.id) === String(classId));
    if (classItem) {
      setSelectedClass(classItem);
      setSelectedSubject(null);
      setSubjectData([]);
      if (selectedBoard)
        fetchSubjectsByBoardClass(
          selectedBoard.board_name || selectedBoard.name,
          classItem.name
        );
    }
  };

  const handleSubjectSelection = (subjectId) => {
    if (!subjectId) {
      setSelectedSubject(null);
      return;
    }
    setSelectedSubject(subjectId);
  };

  const handleInputChange = (field, value) => {
    setQuestionData((prev) => ({ ...prev, [field]: value }));
  };

  // ---------------- chapter create ----------------
  const handleConfirmSelection = async () => {
    if (!selectedBoard || !selectedClass || !selectedSubject || !chapterName.trim()) {
      window.alert('Please select Board, Class, Subject and enter Chapter name');
      return;
    }
    setIsLoading(true);
    try {
      const res = await addChapter(selectedSubject, chapterName.trim());
      if (res.data?.status === true) {
        const newChapterId = res.data.data.id;
        setChapterId(newChapterId);
        setQuestionData((prev) => ({ ...prev, subject: selectedSubject }));
        setModalVisible(false);
        showToast(`Chapter "${chapterName}" created successfully!`, 'success');
      } else {
        window.alert(res.data?.message || 'Chapter not created');
      }
    } catch (error) {
      console.error('Chapter Error:', error.response?.data || error.message);
      window.alert(error.response?.data?.message || 'Failed to add chapter');
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- add single question ----------------
  const addQuestion = () => {
    const {
      question, option1, option2, option3, option4, correct_answer,
    } = questionData;

    if (
      question && option1 && option2 && option3 && option4 &&
      correct_answer && selectedSubject && chapterId
    ) {
      const newQuestion = {
        question,
        option1,
        option2,
        option3,
        option4,
        correct_answer,
        subject: Number(selectedSubject),
        chapter_id: chapterId,
      };
      setQuestions((prev) => [...prev, newQuestion]);
      setQuestionData({
        question: '',
        option1: '',
        option2: '',
        option3: '',
        option4: '',
        correct_answer: '',
        subject: selectedSubject,
      });
      showToast('Question added', 'success', 1500);
    } else {
      window.alert('All fields are required');
    }
  };

  // ---------------- bulk upload ----------------
  const handleBulkUploadClick = () => {
    if (!selectedSubject || !chapterId) {
      window.alert('Please select Subject and Chapter first');
      return;
    }
    fileInputRef.current?.click();
  };

  const handleBulkFilePicked = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!window.confirm(`Upload file: ${file.name}?`)) return;
    uploadFileToServer(file);
  };

  // ✅ NO REDIRECT — stay on same page
  const uploadFileToServer = async (file) => {
    setIsLoading(true);
    try {
      const userData = JSON.parse(getFromStorage('userData') || '{}');
      const teacherId = userData.id;

      const bulkData = {
        id: teacherId,
        subject: selectedSubject,
        chapter_id: chapterId,
        file,
      };

      const response = await uploadBulkQuestions(bulkData);

      if (response.status === 201 || response.status === 200) {
        showSuccess('Questions uploaded successfully! You can upload more.');
        showToast('Questions uploaded successfully!', 'success', 3000);
      } else {
        throw new Error(response.data?.error || 'Upload failed');
      }
    } catch (error) {
      console.error('BULK UPLOAD ERROR:', error.response?.data || error.message);
      showToast(
        error.response?.data?.message || error.message || 'Upload failed',
        'error',
        3000
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- preview excel ----------------
  const handlePreviewAndUploadClick = () => {
    if (!selectedSubject || !chapterId) {
      window.alert('Please select Subject and Chapter first');
      return;
    }
    previewInputRef.current?.click();
  };

  const handlePreviewFilePicked = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(firstSheet);

      if (jsonData.length === 0) {
        window.alert('The file is empty or invalid');
        return;
      }
      if (window.confirm(`${jsonData.length} questions found. Upload now?`)) {
        uploadFileToServer(file);
      }
    } catch (err) {
      console.error('Preview Error:', err);
      window.alert('Failed to parse Excel file.');
    }
  };

  // ---------------- download template ----------------
  const downloadTemplate = () => {
    const templateData = [
      {
        question: 'What is the capital?',
        option1: 'A',
        option2: 'B',
        option3: 'C',
        option4: 'D',
        correct_answer: 'A',
      },
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(templateData);
    XLSX.utils.book_append_sheet(wb, ws, 'Questions');

    const wbout = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
    const blob = new Blob([wbout], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'question_template.xlsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ✅ NO REDIRECT — manual submit ke baad same page, questions list clear
  const handleSubmit = async () => {
    if (questions.length === 0) {
      window.alert('Please add at least one question');
      return;
    }
    setIsLoading(true);
    try {
      const userData = JSON.parse(getFromStorage('userData') || '{}');
      const id = userData.id;
      const payload = { questions };
      const response = await uploadQuestions({ id, payload });
      if (response) {
        const count = questions.length;
        setQuestions([]);
        showSuccess(`${count} questions saved successfully! Add more or upload another Excel.`);
        showToast('Questions saved successfully!', 'success', 3000);
      }
    } catch (error) {
      console.error('API ERROR:', error.response?.data || error.message);
      showToast('Some error occurred', 'error', 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const openBottomSheet = () => {
    setModalVisible(true);
    fetchBoards();
  };
  const closeBottomSheet = () => setModalVisible(false);

  const isSubjectSelected = selectedSubject !== null;
  const isChapterCreated = chapterId !== null;

  const selectedSubjectName =
    subjectData.find((s) => String(s.id) === String(selectedSubject))?.name || '';

  return (
    <div className="space-y-6">
      {/* ================= Page Header (Dashboard style) ================= */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Question Upload</h1>
          <p className="text-gray-500 text-sm mt-1">
            Upload questions via Excel file or add them manually.
          </p>
        </div>
        <button
          onClick={openBottomSheet}
          className="btn-secondary flex items-center gap-2 text-sm"
        >
          <DocumentArrowUpIcon className="w-4 h-4" />
          {isSubjectSelected ? 'Change Selection' : 'Select Details'}
        </button>
      </div>

      {/* ================= Toast ================= */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-[100] px-5 py-3.5 rounded-xl shadow-2xl text-white text-sm font-semibold flex items-center gap-2 ${
            toast.type === 'error'
              ? 'bg-gradient-to-r from-red-500 to-rose-600'
              : 'bg-gradient-to-r from-emerald-500 to-green-600'
          }`}
        >
          {toast.type === 'error' ? (
            <ExclamationCircleIcon className="w-5 h-5" />
          ) : (
            <CheckCircleIcon className="w-5 h-5" />
          )}
          {toast.message}
        </div>
      )}

      {/* ================= Success Banner ================= */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
          <CheckCircleIcon className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-green-800">{successMessage}</p>
            <p className="text-xs text-green-600 mt-1">
              You can upload more Excel files or add more questions below.
            </p>
          </div>
          <button
            onClick={() => setSuccessMessage(null)}
            className="text-green-600 hover:text-green-800 transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* ================= Current Selection Card ================= */}
      {isSubjectSelected && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
              <CheckCircleIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                Current Selection
              </p>
              <p className="text-sm font-semibold text-gray-800 truncate mt-0.5">
                {selectedBoard?.board_name || selectedBoard?.name} →{' '}
                {selectedClass?.name} → {selectedSubjectName}
                {chapterId ? ` → ${chapterName}` : ''}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= Empty state OR content ================= */}
      {!isSubjectSelected || !isChapterCreated ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10 text-center">
          <div className="w-20 h-20 rounded-full bg-blue-50 mx-auto flex items-center justify-center mb-4">
            <ExclamationCircleIcon className="w-10 h-10 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            Select Board → Class → Subject → Chapter
          </h3>
          <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
            You need to select board, class, subject and confirm a chapter name
            before uploading questions.
          </p>
          <button
            onClick={openBottomSheet}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg mt-5 transition-colors"
          >
            <CheckIcon className="w-4 h-4" />
            Select Now
          </button>
        </div>
      ) : (
        <>
          {/* ================= Bulk Upload Card ================= */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Bulk Upload (Excel)
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Upload multiple questions using an Excel or CSV file
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={handleBulkUploadClick}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-3 rounded-lg disabled:opacity-50 transition-colors"
              >
                <ArrowUpTrayIcon className="w-4 h-4" />
                Upload Excel
              </button>
              <button
                onClick={handlePreviewAndUploadClick}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium text-sm py-3 rounded-lg disabled:opacity-50 transition-colors"
              >
                <EyeIcon className="w-4 h-4" />
                Preview & Upload
              </button>
              <button
                onClick={downloadTemplate}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-medium text-sm py-3 rounded-lg disabled:opacity-50 transition-colors"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                Download Template
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={handleBulkFilePicked}
            />
            <input
              ref={previewInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={handlePreviewFilePicked}
            />
          </div>

          {/* ================= Manual Add Card ================= */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Add Manually</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Fill in the details below to add a question
                </p>
              </div>
              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                {questions.length} added
              </span>
            </div>

            <div className="space-y-4">
              {/* Question */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Question
                </label>
                <textarea
                  rows={2}
                  placeholder="Enter your question"
                  value={questionData.question}
                  onChange={(e) => handleInputChange('question', e.target.value)}
                  disabled={isLoading}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white"
                />
              </div>

              {/* Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Options
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['option1', 'option2', 'option3', 'option4'].map((k, i) => (
                    <input
                      key={k}
                      placeholder={`Option ${i + 1}`}
                      value={questionData[k]}
                      onChange={(e) => handleInputChange(k, e.target.value)}
                      disabled={isLoading}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white"
                    />
                  ))}
                </div>
              </div>

              {/* Correct Answer */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Correct Answer
                </label>
                <input
                  placeholder="Enter correct answer"
                  value={questionData.correct_answer}
                  onChange={(e) => handleInputChange('correct_answer', e.target.value)}
                  disabled={isLoading}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white"
                />
              </div>
            </div>

            <button
              onClick={addQuestion}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium text-sm py-3 rounded-lg mt-4 disabled:opacity-50 transition-colors"
            >
              <PlusCircleIcon className="w-5 h-5" />
              Add Question
            </button>
          </div>

          {/* ================= Questions List Card ================= */}
          {questions.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Added Questions
                </h3>
                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {questions.length}
                </span>
              </div>

              <div className="space-y-3">
                {questions.map((item, index) => (
                  <div
                    key={index}
                    className="border border-gray-100 rounded-lg p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded">
                        Q{index + 1}
                      </span>
                      <button
                        onClick={() => {
                          const updated = [...questions];
                          updated.splice(index, 1);
                          setQuestions(updated);
                        }}
                        className="w-7 h-7 rounded-lg bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-gray-800 mb-2">
                      {item.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-gray-600 mb-2">
                      <span>1. {item.option1}</span>
                      <span>2. {item.option2}</span>
                      <span>3. {item.option3}</span>
                      <span>4. {item.option4}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 px-2.5 py-1 rounded">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-xs font-semibold text-green-800">
                        Correct: {item.correct_answer}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full mt-5 py-3.5 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Uploading...' : `Submit ${questions.length} Questions`}
              </button>
            </div>
          )}
        </>
      )}

      {/* ================= Modal ================= */}
      {isModalVisible && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={closeBottomSheet}
        >
          <div
            className="bg-white rounded-xl w-full max-w-md max-h-[85vh] overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-gray-800">Select Details</h3>
              <button
                onClick={closeBottomSheet}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <XMarkIcon className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Board
                </label>
                <select
                  value={selectedBoard?.id || ''}
                  onChange={(e) => handleBoardSelection(e.target.value)}
                  disabled={isLoading}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Select Board</option>
                  {boards.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.board_name || b.name}
                    </option>
                  ))}
                </select>
              </div>

              {selectedBoard && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Class
                  </label>
                  <select
                    value={selectedClass?.id || ''}
                    onChange={(e) => handleClassSelection(e.target.value)}
                    disabled={isLoading}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="">Select Class</option>
                    {classData.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {selectedClass && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Subject
                  </label>
                  <select
                    value={selectedSubject || ''}
                    onChange={(e) => handleSubjectSelection(e.target.value)}
                    disabled={isLoading}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="">Select Subject</option>
                    {subjectData.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {selectedSubject && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Chapter Name
                  </label>
                  <input
                    placeholder="e.g. Chapter 1, Derivative, etc."
                    value={chapterName}
                    onChange={(e) => setChapterName(e.target.value)}
                    disabled={isLoading}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white"
                  />
                </div>
              )}
            </div>

            <button
              onClick={handleConfirmSelection}
              disabled={
                !selectedBoard ||
                !selectedClass ||
                !selectedSubject ||
                !chapterName.trim() ||
                isLoading
              }
              className="w-full mt-6 py-3 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Creating Chapter...' : 'Confirm & Create Chapter'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}