

class Complaint {
    /**
     * ดึงข้อมูลการร้องเรียนทั้งหมด เรียงตามวันที่ (ล่าสุดก่อน)
     * @returns  อาร์เรย์ของการร้องเรียนทั้งหมด
     */
    static getAllComplaints() {
        const complaints = Database.getData(Database.KEYS.COMPLAINTS) || [];
        
        // เรียงตามวันที่ ล่าสุดก่อน
        return complaints.sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
    }

    /**
     * ดึงข้อมูลการร้องเรียนตาม ID
     * @param รหัสการร้องเรียน
     * @returns  ข้อมูลการร้องเรียน หรือ null ถ้าไม่พบ
     */
    static getComplaintById(id) {
        return Database.findById(Database.KEYS.COMPLAINTS, parseInt(id));
    }

    /**
     * ดึงข้อมูลการร้องเรียนพร้อมข้อมูลร้านและโรงอาหาร
     * @param รหัสการร้องเรียน
     * @returns  ข้อมูลการร้องเรียนแบบเต็ม
     */
    static getComplaintWithDetails(id) {
        const complaint = this.getComplaintById(id);
        if (!complaint) return null;

        const stall = Stall.getStallById(complaint.storeId);
        const canteen = stall ? Canteen.getCanteenById(stall.canteenId) : null;

        return {
            ...complaint,
            stall: stall,
            canteen: canteen
        };
    }

    /**
     * ดึงข้อมูลการร้องเรียนทั้งหมดพร้อมข้อมูลร้าน
     * @returns  อาร์เรย์ของการร้องเรียนพร้อมข้อมูลร้าน
     */
    static getAllComplaintsWithDetails() {
        const complaints = this.getAllComplaints();
        
        return complaints.map(complaint => {
            const stall = Stall.getStallById(complaint.storeId);
            const canteen = stall ? Canteen.getCanteenById(stall.canteenId) : null;
            
            return {
                ...complaint,
                stall: stall,
                canteen: canteen
            };
        });
    }

    /**
     * แก้ไขข้อมูลการร้องเรียน
     * @param รหัสการร้องเรียน
     * @param ข้อมูลที่ต้องการแก้ไข
     * @returns true ถ้าสำเร็จ
     */
    static updateComplaint(id, data) {
        return Database.updateItem(Database.KEYS.COMPLAINTS, parseInt(id), data);
    }

    /**
     * เปลี่ยนสถานะการร้องเรียน
     * Business Rule: เมื่อมีการตอบกลับ ต้องเปลี่ยนสถานะเป็น "ดำเนินการแล้ว"
     * @param รหัสการร้องเรียน
     * @param สถานะใหม่ (รอตรวจสอบ / ดำเนินการแล้ว)
     * @returns true ถ้าสำเร็จ
     */
    static updateComplaintStatus(id, status) {
        if (status !== 'รอตรวจสอบ' && status !== 'ดำเนินการแล้ว') {
            console.error('สถานะไม่ถูกต้อง');
            return false;
        }

        return this.updateComplaint(id, { status: status });
    }
}
