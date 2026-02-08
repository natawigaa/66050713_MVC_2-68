/**
 * Response.js - Model สำหรับจัดการข้อมูลการตอบกลับ
 * ตาราง Responses: รหัสร้องเรียน, วันที่ตอบกลับ, ข้อความตอบกลับ
 */

class Response {
    /**
     * ดึงข้อมูลการตอบกลับตามการร้องเรียน (เรียงตามวันที่)
     * Business Rule: การร้องเรียนหนึ่งรายการสามารถมีการตอบกลับได้หลายครั้ง
     * @param {number} complaintId - รหัสการร้องเรียน
     * @returns {Array} อาร์เรย์ของการตอบกลับทั้งหมดของการร้องเรียนนั้น
     */
    static getResponsesByComplaintId(complaintId) {
        const responses = Database.filter(
            Database.KEYS.RESPONSES,
            response => response.complaintId === parseInt(complaintId)
        );

        // เรียงตามวันที่ เก่าก่อน (เพื่อดู timeline)
        return responses.sort((a, b) => {
            return new Date(a.date) - new Date(b.date);
        });
    }

    /**
     * สร้างการตอบกลับใหม่
     * Business Rule: เมื่อมีการตอบกลับ ต้องเปลี่ยนสถานะเป็น "ดำเนินการแล้ว"
     * @param {Object} data - ข้อมูลการตอบกลับ {complaintId, message}
     * @returns {Object|null} ข้อมูลการตอบกลับที่สร้างแล้ว
     */
    static createResponse(data) {
        if (!data.complaintId || !data.message) {
            console.error('ข้อมูลไม่ครบถ้วน: ต้องมี complaintId และ message');
            return null;
        }

        // ตรวจสอบว่ามีการร้องเรียนนี้จริง
        const complaint = Complaint.getComplaintById(data.complaintId);
        if (!complaint) {
            console.error('ไม่พบการร้องเรียนนี้');
            return null;
        }

        // สร้างการตอบกลับ
        const response = Database.addItem(Database.KEYS.RESPONSES, {
            complaintId: parseInt(data.complaintId),
            date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
            message: data.message.trim()
        });

        if (response) {
            // Business Rule: เปลี่ยนสถานะเป็น "ดำเนินการแล้ว"
            Complaint.updateComplaintStatus(
                data.complaintId,
                'ดำเนินการแล้ว'
            );
            console.log('✅ เปลี่ยนสถานะการร้องเรียนเป็น "ดำเนินการแล้ว"');
        }

        return response;
    }
}
