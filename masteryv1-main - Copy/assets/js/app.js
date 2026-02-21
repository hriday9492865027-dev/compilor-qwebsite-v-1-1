/**
 * Main App Script
 * Shared utilities and Data Service.
 */

const DB_EXAMS = 'ems_exams';
const DB_RESULTS = 'ems_results';

class ExamService {
    // --- Exams ---
    static getExams() {
        const data = localStorage.getItem(DB_EXAMS);
        return data ? JSON.parse(data) : [];
    }

    static saveExam(exam) {
        const exams = this.getExams();
        // Check if update or new
        const index = exams.findIndex(e => e.id === exam.id);
        if (index > -1) {
            exams[index] = exam;
        } else {
            exams.push(exam);
        }
        localStorage.setItem(DB_EXAMS, JSON.stringify(exams));
    }

    static getExamById(id) {
        const exams = this.getExams();
        return exams.find(e => e.id === id);
    }

    // --- Results ---
    static submitResult(result) {
        const results = this.getResults();
        results.push(result);
        localStorage.setItem(DB_RESULTS, JSON.stringify(results));
    }

    static getResults() {
        const data = localStorage.getItem(DB_RESULTS);
        return data ? JSON.parse(data) : [];
    }

    static getStudentResults(studentId) {
        return this.getResults().filter(r => r.studentId === studentId);
    }

    // --- Helpers ---
    static generateId() {
        return 'exam_' + Math.random().toString(36).substr(2, 9);
    }
}

window.ExamService = ExamService;

console.log('ExamiNation App Initialized');
