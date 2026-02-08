/**
 * StallView.js - View สำหรับแสดงผลร้านอาหาร
 * รับผิดชอบการสร้าง HTML template เท่านั้น
 */

class StallView {
    /**
     * สร้าง HTML card สำหรับร้านอาหาร
     * @param {Object} stall - ข้อมูลร้านอาหารพร้อมจำนวนการร้องเรียน
     * @returns {string} HTML string
     */
    static renderCard(stall) {
        const complaintClass = this.getComplaintCountClass(stall);
        const hasComplaints = stall.complaintCount > 0;
        
        return `
            <div class="stall-card" ${
                hasComplaints ? `style="cursor: pointer;" onclick="window.location.href='complaints-list.html?storeId=${stall.id}'"` : ''
            }>
                <div class="stall-header">
                    <div>
                        <div class="stall-name">${stall.name}</div>
                        <div class="stall-location">${stall.canteen?.location || '-'}</div>
                        <div class="stall-canteen">${stall.canteen?.name || '-'}</div>
                    </div>
                    <div class="complaint-count ${complaintClass}">
                        ${stall.complaintCount} รายการ
                    </div>
                </div>
                ${
                    hasComplaints ? '<div style="text-align: right; margin-top: 10px; color: #007bff; font-size: 14px;">ดูการร้องเรียน</div>' : ''
                }
            </div>
        `;
    }

    /**
     * กำหนด CSS class ตามสถานะการร้องเรียน
     * @param {Object} stall - ข้อมูลร้าน
     * @returns {string} CSS class name
     */
    static getComplaintCountClass(stall) {
        if (stall.complaintCount === 0) return 'low'; // ไม่มีการร้องเรียน = เขียว
        if (stall.hasPendingComplaints) return 'high'; // มีรายการรอตอบ = แดง
        return 'low'; // ตอบหมดแล้ว = เขียว
    }

    /**
     * สร้าง HTML สำหรับกรณีไม่มีร้านอาหาร
     * @returns {string} HTML string
     */
    static renderEmpty() {
        return `
            <div class="empty-state">
                <h3>ไม่มีร้านอาหาร</h3>
                <p>ยังไม่มีร้านอาหารในระบบ</p>
            </div>
        `;
    }
}
