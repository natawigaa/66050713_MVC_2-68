

class ResponseController {
    /**
     * แสดงการตอบกลับทั้งหมดของการร้องเรียน
     * @param  รหัสการร้องเรียน
     */
    static displayResponses(complaintId) {
        const container = document.getElementById('responses-container');
        if (!container) return;

        // ดึงข้อมูลจาก Model
        const responses = Response.getResponsesByComplaintId(complaintId);

        // เรียก View เพื่อ render
        if (responses.length === 0) {
            container.innerHTML = ResponseView.renderEmpty();
        } else {
            let html = '<h2>การตอบกลับ</h2>';
            responses.forEach((response, index) => {
                html += ResponseView.renderCard(response, index + 1);
            });
            container.innerHTML = html;
        }
    }

    /**
     * จัดการฟอร์มตอบกลับการร้องเรียน
     * @param  รหัสการร้องเรียน
     */
    static setupResponseForm(complaintId) {
        console.log('📝 setupResponseForm เรียกด้วย ID:', complaintId);
        
        const form = document.getElementById('response-form');
        if (!form) {
            console.error('ไม่พบ form #response-form');
            return;
        }

        // ดึงข้อมูลการร้องเรียน
        const complaint = Complaint.getComplaintWithDetails(complaintId);
        console.log('📄 ข้อมูลการร้องเรียน:', complaint);
        
        if (!complaint) {
            alert('ไม่พบข้อมูลการร้องเรียนนี้');
            window.location.href = 'complaints-list.html';
            return;
        }

        // แสดงข้อมูลการร้องเรียน
        this.displayComplaintSummary(complaint);

        // จัดการ Submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleResponseSubmit(complaintId);
        });

        // จัดการปุ่มยกเลิก
        const btnCancel = document.getElementById('btn-cancel');
        if (btnCancel) {
            btnCancel.addEventListener('click', () => {
                this.redirectToComplaintDetail(complaintId);
            });
        }
    }

    /**
     * แสดงสรุปการร้องเรียนที่กำลังตอบกลับ
     * @param - ข้อมูลการร้องเรียน
     */
    static displayComplaintSummary(complaint) {
        const summaryDiv = document.getElementById('complaint-summary');
        if (!summaryDiv) {
            console.error('ไม่พบ element #complaint-summary');
            return;
        }
        
        console.log('✅ แสดงการร้องเรียน ID:', complaint.id);

        // เรียก View เพื่อ render
        summaryDiv.innerHTML = ComplaintView.renderSummary(complaint);
    }

   

    /**
    
     * เมื่อตอบกลับ ต้องเปลี่ยนสถานะเป็น "ดำเนินการแล้ว"
     * @param - รหัสการร้องเรียน
     */
    static handleResponseSubmit(complaintId) {
        
        
        const messageEl = document.getElementById('response-message');
        if (!messageEl) {
            console.error('ไม่พบ textarea #response-message');
            return;
        }

        const message = messageEl.value.trim();
        console.log(' ข้อความ:', message);

        if (!message) {
            alert('กรุณากรอกข้อความตอบกลับ');
            return;
        }

        // เพิ่มการตอบกลับผ่าน Model
        // Model จะจัดการเปลี่ยนสถานะเป็น "ดำเนินการแล้ว" อัตโนมัติ
        const response = Response.createResponse({
            complaintId: complaintId,
            message: message
        });

        console.log(' Response result:', response);

        if (response) {
            
            alert('บันทึกการตอบกลับสำเร็จ!');
            // หลังตอบกลับ ต้องกลับไปหน้ารายละเอียดการร้องเรียน
            this.redirectToComplaintDetail(complaintId);
        } else {
            console.error('บันทึกล้มเหลว');
            alert('เกิดข้อผิดพลาดในการบันทึกการตอบกลับ');
        }
    }

    /**
     * กลับไปหน้ารายละเอียดการร้องเรียน
     * หลังตอบกลับ ต้องกลับไปหน้ารายละเอียดการร้องเรียน
     * @param - รหัสการร้องเรียน
     */
    static redirectToComplaintDetail(complaintId) {
        window.location.href = `complaint-detail.html?id=${complaintId}`;
    }
}
