/**
 * ComplaintView.js - View สำหรับแสดงผลการร้องเรียน
 * รับผิดชอบการสร้าง HTML template เท่านั้น
 */

class ComplaintView {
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
     * สร้าง HTML card สำหรับการร้องเรียน
     * @param {Object} complaint - ข้อมูลการร้องเรียนพร้อมรายละเอียด
     * @returns {string} HTML string
     */
    static renderCard(complaint) {
        const statusClass = complaint.status === 'รอตรวจสอบ' ? 'status-pending' : 'status-completed';
        
        return `
            <div class="complaint-card">
                <div class="complaint-header">
                    <span class="complaint-id">#${String(complaint.id).padStart(3, '0')}</span>
                    <span class="complaint-date">${this.formatDate(complaint.date)}</span>
                </div>
                <div class="complaint-type">${complaint.type}</div>
                <h3 class="complaint-title">${complaint.stall?.name || 'ไม่ระบุ'} - ${complaint.canteen?.name || 'ไม่ระบุ'}</h3>
                <p class="complaint-description">${complaint.description}</p>
                <div class="complaint-footer">
                    <span class="complaint-status ${statusClass}">${complaint.status}</span>
                    <a href="complaint-detail.html?id=${complaint.id}" class="btn-view-detail">ดูรายละเอียด</a>
                </div>
            </div>
        `;
    }

    /**
     * สร้าง HTML สำหรับรายละเอียดการร้องเรียน
     * @param {Object} complaint - ข้อมูลการร้องเรียนพร้อมรายละเอียด
     * @returns {string} HTML string
     */
    static renderDetail(complaint) {
        const statusClass = complaint.status === 'รอตรวจสอบ' ? 'status-pending' : 'status-completed';
        
        return `
            <div class="detail-box">
                <h2>รายละเอียดการร้องเรียน</h2>
                
                <div class="detail-row">
                    <div class="detail-label">รหัสร้องเรียน:</div>
                    <div class="detail-value">#${String(complaint.id).padStart(3, '0')}</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">ร้านอาหาร:</div>
                    <div class="detail-value">${complaint.stall?.name || 'ไม่ระบุ'}</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">โรงอาหาร:</div>
                    <div class="detail-value">${complaint.canteen?.name || 'ไม่ระบุ'} (${complaint.canteen?.location || '-'})</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">วันที่ร้องเรียน:</div>
                    <div class="detail-value">${this.formatDate(complaint.date)}</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">ประเภทปัญหา:</div>
                    <div class="detail-value">
                        <span class="complaint-type">${complaint.type}</span>
                    </div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">รายละเอียด:</div>
                    <div class="detail-value">${complaint.description}</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">สถานะ:</div>
                    <div class="detail-value">
                        <span class="complaint-status ${statusClass}">${complaint.status}</span>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * สร้าง HTML สำหรับสรุปการร้องเรียน (ในหน้าตอบกลับ)
     * @param {Object} complaint - ข้อมูลการร้องเรียน
     * @returns {string} HTML string
     */
    static renderSummary(complaint) {
        return `
            <h3>การร้องเรียนที่กำลังตอบกลับ</h3>
            <div class="detail-row">
                <div class="detail-label">รหัสร้องเรียน:</div>
                <div class="detail-value">#${String(complaint.id).padStart(3, '0')}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">ร้านอาหาร:</div>
                <div class="detail-value">${complaint.stall?.name || 'ไม่ระบุ'} - ${complaint.canteen?.name || 'ไม่ระบุ'}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">ปัญหา:</div>
                <div class="detail-value">${complaint.description}</div>
            </div>
        `;
    }

    /**
     * สร้าง HTML สำหรับกรณีไม่มีข้อมูล
     * @param {string} message - ข้อความที่จะแสดง
     * @returns {string} HTML string
     */
    static renderEmpty(message = 'ยังไม่มีการร้องเรียนในระบบ') {
        return `
            <div class="empty-state">
                <h3>ไม่มีการร้องเรียน</h3>
                <p>${message}</p>
            </div>
        `;
    }
}
