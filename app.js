

// Initialize database เมื่อเปิดหน้า index.html
document.addEventListener('DOMContentLoaded', async function() {
    console.log('หน้า Index เริ่มทำงาน');
    
    // โหลดข้อมูลครั้งแรก (ถ้ายังไม่มีใน localStorage)
    if (!Database.hasData()) {
        console.log('ไม่พบข้อมูลใน localStorage, กำลังโหลดจาก data.json...');
        await Database.initializeData();
    }
});


 //ฟังก์ชันสำหรับปุ่ม "อัปเดตข้อมูลหลัก" ใน index.html
  
async function syncData() {
    if (confirm('ยืนยันการอัปเดตข้อมูลหลัก?')) {
        const success = await Database.syncWithDataJson();
        if (success) {
            alert('อัปเดตข้อมูลสำเร็จ!');
            location.reload(); // รีเฟรชหน้า
        }
    }
}

