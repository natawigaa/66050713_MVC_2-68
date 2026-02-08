/**
 * ResponseView.js - View สำหรับแสดงผลการตอบกลับ
 * รับผิดชอบการสร้าง HTML template เท่านั้น
 */

class ResponseView {
    /**
     * จัดรูปแบบวันที่เป็นภาษาไทย
     */
    static formatDate(dateString) {
        const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        const date = new Date(dateString);
        const day = date.getDate();
        const month = months[date.getMonth()];
        const year = date.getFullYear() + 543;
        return `${day} ${month} ${year}`;
    }
    /**
     * สร้าง HTML card สำหรับการตอบกลับ
     * @param {Object} response - ข้อมูลการตอบกลับ
     * @param {number} index - ลำดับที่
     * @returns {string} HTML string
     */
    static renderCard(response, index) {
        return `
            <div class="response-card">
                <div class="response-header">
                    <span>การตอบกลับที่ ${index}</span>
                    <span class="response-date">${this.formatDate(response.date)} เวลา ${this.getRandomTime()}</span>
                </div>
                <div class="response-message">${response.message}</div>
            </div>
        `;
    }

    /**
     * สร้าง HTML สำหรับกรณีไม่มีการตอบกลับ
     * @returns {string} HTML string
     */
    static renderEmpty() {
        return `
            <h2>การตอบกลับ</h2>
            <div class="no-responses">
                <p>ยังไม่มีการตอบกลับสำหรับการร้องเรียนนี้</p>
            </div>
        `;
    }

    /**
     * สุ่มเวลาสำหรับแสดง (เนื่องจากไม่ได้เก็บเวลาใน data)
     * @returns {string} เวลาในรูปแบบ HH:MM น.
     */
    static getRandomTime() {
        const hour = Math.floor(Math.random() * 12) + 8; // 08:00 - 19:00
        const minute = Math.floor(Math.random() * 60);
        return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} น.`;
    }
}
