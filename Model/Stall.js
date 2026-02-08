/**
 * Stall.js - Model สำหรับจัดการข้อมูลร้านอาหาร
 * ตาราง Stores: รหัสร้าน, ชื่อร้าน, รหัสโรงอาหาร
 */

class Stall {
    /**
     * ดึงข้อมูลร้านอาหารทั้งหมด
     * @returns {Array} อาร์เรย์ของร้านอาหารทั้งหมด
     */
    static getAllStalls() {
        return Database.getData(Database.KEYS.STORES) || [];
    }

    /**
     * ดึงข้อมูลร้านอาหารตาม ID
     * @param {number} id - รหัสร้าน
     * @returns {Object|null} ข้อมูลร้านอาหาร หรือ null ถ้าไม่พบ
     */
    static getStallById(id) {
        return Database.findById(Database.KEYS.STORES, parseInt(id));
    }

    /**
     * ดึงข้อมูลร้านอาหารทั้งหมดพร้อมจำนวนการร้องเรียนและสถานะ
     * @returns {Array} อาร์เรย์ของร้านอาหารพร้อมจำนวนการร้องเรียนและสถานะ
     */
    static getStallsWithComplaintCount() {
        const stalls = this.getAllStalls();
        const complaints = Database.getData(Database.KEYS.COMPLAINTS) || [];

        return stalls.map(stall => {
            const canteen = Canteen.getCanteenById(stall.canteenId);
            const stallComplaints = complaints.filter(c => c.storeId === stall.id);
            const complaintCount = stallComplaints.length;
            
            // ตรวจสอบว่ามีการร้องเรียนที่ยัง "รอตรวจสอบ" หรือไม่
            const hasPendingComplaints = stallComplaints.some(
                c => c.status === 'รอตรวจสอบ'
            );

            return {
                ...stall,
                canteen: canteen,
                complaintCount: complaintCount,
                hasPendingComplaints: hasPendingComplaints // true = มีรายการรอตอบ, false = ตอบหมดแล้ว
            };
        });
    }
}
