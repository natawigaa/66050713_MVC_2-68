

class StallController {
   
    static displayStallsWithComplaintCount() {
        const container = document.getElementById('stalls-container');
        if (!container) return;

        // ดึงข้อมูลจาก Model
        const stalls = Stall.getStallsWithComplaintCount();
        const canteens = Canteen.getAllCanteens();

        // ถ้าไม่มีข้อมูล - เรียก View
        if (stalls.length === 0) {
            container.innerHTML = StallView.renderEmpty();
            return;
        }

        // จัดกลุ่มร้านอาหารตามโรงอาหาร
        let html = '';
        
        canteens.forEach(canteen => {
            const stallsInCanteen = stalls.filter(s => s.canteenId === canteen.id);
            
            if (stallsInCanteen.length > 0) {
                html += `<h3 style="color: #333; margin-top: 30px; margin-bottom: 15px;">${canteen.name}</h3>`;
                
                // เรียก View เพื่อ render แต่ละร้าน
                stallsInCanteen.forEach(stall => {
                    html += StallView.renderCard(stall);
                });
            }
        });

        container.innerHTML = html;
    }
}
