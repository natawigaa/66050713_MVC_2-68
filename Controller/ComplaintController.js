
//ComplaintController.js - Controller สำหรับจัดการการร้องเรียน

 

class ComplaintController {
    /**
     * แสดงการร้องเรียนทั้งหมดในหน้า complaints-list.html
     * สามารถกรองตามร้านได้ (ถ้ามี storeId ใน URL)
     * @param  storeId - รหัสร้าน (สำหรับกรอง)
     */
    static displayAllComplaints(storeId = null) {
        const container = document.getElementById('complaints-container');
        if (!container) return;

        // ดึงข้อมูลจาก Model และกรอง (ถ้ามี storeId)
        let complaints = Complaint.getAllComplaintsWithDetails();
        let stall = null;
        
        if (storeId) {
            complaints = complaints.filter(c => c.storeId === parseInt(storeId));
            stall = Stall.getStallById(parseInt(storeId));
            
            // อัปเดตหัวข้อหน้า
            const headerTitle = document.querySelector('main h2');
            if (headerTitle && stall) {
                headerTitle.innerHTML = `
                    การร้องเรียน: <span style="color: #32373c;">${stall.name}</span>
                    <a href="complaints-list.html" style="font-size: 14px; margin-left: 15px; color: #666;">ดูทั้งหมด</a>
                `;
            }
        }

        // ถ้าไม่มีข้อมูล - เรียก View
        if (complaints.length === 0) {
            const emptyMessage = stall 
                ? `ไม่มีการร้องเรียนสำหรับร้าน "${stall.name}"` 
                : 'ยังไม่มีการร้องเรียนในระบบ';
            container.innerHTML = ComplaintView.renderEmpty(emptyMessage);
            return;
        }

        // เรียก View เพื่อ render HTML
        container.innerHTML = complaints
            .map(complaint => ComplaintView.renderCard(complaint))
            .join('');
    }

    /**
     // แสดงรายละเอียดการร้องเรียนในหน้า complaint-detail.html
      @param // รหัสการร้องเรียน
     */
    static displayComplaintDetail(id) {
        const container = document.getElementById('complaint-detail-container');
        if (!container) return;

        // ดึงข้อมูลจาก Model
        const complaint = Complaint.getComplaintWithDetails(id);

        if (!complaint) {
            container.innerHTML = '<p>ไม่พบข้อมูลการร้องเรียนนี้</p>';
            return;
        }

        // เรียก View เพื่อ render HTML
        container.innerHTML = ComplaintView.renderDetail(complaint);
    }
}
