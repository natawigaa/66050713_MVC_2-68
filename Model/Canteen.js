

class Canteen {
    /**
     * ดึงข้อมูลโรงอาหารทั้งหมด
     * @returns  อาร์เรย์ของโรงอาหารทั้งหมด
     */
    static getAllCanteens() {
        return Database.getData(Database.KEYS.CANTEENS) || [];
    }

    /**
     * ดึงข้อมูลโรงอาหารตาม ID
     * @param รหัสโรงอาหาร
     * @returns  ข้อมูลโรงอาหาร หรือ null ถ้าไม่พบ
     */
    static getCanteenById(id) {
        return Database.findById(Database.KEYS.CANTEENS, parseInt(id));
    }
}
