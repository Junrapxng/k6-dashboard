import http from 'k6/http';
import { sleep } from 'k6';

// --- เพิ่มส่วนนี้เข้ามา ---
export const options = {
  stages: [
    // ค่อยๆ เพิ่มผู้ใช้จาก 0 เป็น 100 คน ในเวลา 30 วินาที
    { duration: '30s', target: 100 },

    // คงผู้ใช้ 100 คนไว้ต่อเนื่อง 1 นาที
    { duration: '1m', target: 100 },

    // ค่อยๆ ลดผู้ใช้จาก 100 กลับมาเป็น 0 ในเวลา 30 วินาที
    { duration: '30s', target: 0 },
  ],
};
// --------------------

export default function () {
  http.get('http://localhost:8000/posts');
  sleep(1);
}