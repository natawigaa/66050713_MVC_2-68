
 //จัดการ logic ระหว่าง Model (Canteen) และ View
 

class CanteenController {
    
    static displayAllCanteens() {
        const canteens = Canteen.getAllCanteens();
        console.log('โรงอาหารทั้งหมด:', canteens);
        return canteens;
    }

    /**
     * ดึงชื่อโรงอาหารเพื่อแสดงในหน้าอื่นๆ
     * @param  canteenId - รหัสโรงอาหาร
     * @returns  ชื่อโรงอาหาร
     */
    static getCanteenName(canteenId) {
        const canteen = Canteen.getCanteenById(canteenId);
        return canteen ? canteen.name : 'ไม่ระบุ';
    }

    /**
     * ดึงข้อมูลโรงอาหาร
     * @param  canteenId - รหัสโรงอาหาร
     * @returns ข้อมูลโรงอาหาร
     */
    static getCanteenInfo(canteenId) {
        return Canteen.getCanteenById(canteenId);
    }
}
