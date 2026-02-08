

class Database {
    // คีย์สำหรับเก็บข้อมูลใน localStorage
    static KEYS = {
        CANTEENS: 'canteens',
        STORES: 'stores',
        COMPLAINTS: 'complaints',
        RESPONSES: 'responses'
    };

    /**
     * บันทึกข้อมูลลง localStorage
     * @param {string} key - คีย์สำหรับเก็บข้อมูล
     * @param {any} data - ข้อมูลที่ต้องการบันทึก
     */
    static saveData(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error(`Error saving data to ${key}:`, error);
            return false;
        }
    }

    /**
     * ดึงข้อมูลจาก localStorage
     * @param {string} key - คีย์ของข้อมูลที่ต้องการดึง
     * @returns {any} ข้อมูลที่ดึงมา หรือ null ถ้าไม่มี
     */
    static getData(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error getting data from ${key}:`, error);
            return null;
        }
    }

    /**
     * ลบข้อมูลออกจาก localStorage
     * @param key - คีย์ของข้อมูลที่ต้องการลบ
     */
    static deleteData(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error deleting data from ${key}:`, error);
            return false;
        }
    }

    static clearAllData() {
        try {
            Object.values(this.KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            console.log('✅ ล้างข้อมูลทั้งหมดสำเร็จ');
            return true;
        } catch (error) {
            console.error('Error clearing all data:', error);
            return false;
        }
    }

    
      //(Initialize Database)
     
     
    static async initializeData() {
        try {
            console.log('🔄 กำลังโหลดข้อมูลจาก data.json...');

            // Fetch ข้อมูลจาก data.json
            const response = await fetch('data.json');
            
            if (!response.ok) {
                throw new Error('ไม่สามารถโหลดไฟล์ data.json ได้');
            }

            const data = await response.json();

            // บันทึกข้อมูลลง localStorage
            this.saveData(this.KEYS.CANTEENS, data.canteens || []);
            this.saveData(this.KEYS.STORES, data.store || []); // ใช้ "store" ตามไฟล์ JSON
            this.saveData(this.KEYS.COMPLAINTS, data.complaints || []);
            this.saveData(this.KEYS.RESPONSES, data.responses || []);

            console.log('✅ โหลดข้อมูลสำเร็จ!');
            console.log(`📊 โรงอาหาร: ${data.canteens?.length || 0} แห่ง`);
            console.log(`🏪 ร้านอาหาร: ${data.store?.length || 0} ร้าน`);
            console.log(`📋 การร้องเรียน: ${data.complaints?.length || 0} รายการ`);
            console.log(`💬 การตอบกลับ: ${data.responses?.length || 0} รายการ`);

            return true;
        } catch (error) {
            console.error('❌ Error initializing data:', error);
            alert('เกิดข้อผิดพลาดในการโหลดข้อมูล: ' + error.message);
            return false;
        }
    }

    /**
     * ตรวจสอบว่ามีข้อมูลใน localStorage หรือไม่
     * @returns {boolean} true ถ้ามีข้อมูล, false ถ้าไม่มี
     */
    static hasData() {
        const canteens = this.getData(this.KEYS.CANTEENS);
        const stores = this.getData(this.KEYS.STORES);
        const complaints = this.getData(this.KEYS.COMPLAINTS);
        
        return canteens && stores && complaints &&
               canteens.length > 0 && stores.length > 0;
    }

    /**
     * ดึงข้อมูลทั้งหมดจาก localStorage
     * @returns ข้อมูลทั้งหมด
     */
    static getAllData() {
        return {
            canteens: this.getData(this.KEYS.CANTEENS) || [],
            stores: this.getData(this.KEYS.STORES) || [],
            complaints: this.getData(this.KEYS.COMPLAINTS) || [],
            responses: this.getData(this.KEYS.RESPONSES) || []
        };
    }

    /**
     * สร้าง ID ใหม่สำหรับข้อมูล
     * @param {Array} dataArray - อาร์เรย์ของข้อมูล
     * @returns {number} ID ใหม่
     */
    static generateId(dataArray) {
        if (!dataArray || dataArray.length === 0) {
            return 1;
        }
        const maxId = Math.max(...dataArray.map(item => item.id || 0));
        return maxId + 1;
    }

    /**
     * เพิ่มข้อมูลใหม่
     * @param {string} key - คีย์ของข้อมูล
     * @param {Object} newItem - ข้อมูลใหม่ที่ต้องการเพิ่ม
     * @returns {Object} ข้อมูลที่เพิ่มแล้ว (รวม ID)
     */
    static addItem(key, newItem) {
        try {
            const dataArray = this.getData(key) || [];
            const id = this.generateId(dataArray);
            const itemWithId = { id, ...newItem };
            dataArray.push(itemWithId);
            this.saveData(key, dataArray);
            return itemWithId;
        } catch (error) {
            console.error(`Error adding item to ${key}:`, error);
            return null;
        }
    }

    /**
     * อัพเดทข้อมูล
     * @param {string} key - คีย์ของข้อมูล
     * @param {number} id - ID ของข้อมูลที่ต้องการอัพเดท
     * @param {Object} updatedData - ข้อมูลที่ต้องการอัพเดท
     * @returns {boolean} true ถ้าสำเร็จ, false ถ้าไม่สำเร็จ
     */
    static updateItem(key, id, updatedData) {
        try {
            const dataArray = this.getData(key) || [];
            const index = dataArray.findIndex(item => item.id === id);
            
            if (index === -1) {
                console.error(`Item with id ${id} not found in ${key}`);
                return false;
            }

            dataArray[index] = { ...dataArray[index], ...updatedData };
            this.saveData(key, dataArray);
            return true;
        } catch (error) {
            console.error(`Error updating item in ${key}:`, error);
            return false;
        }
    }

    /**
     * ลบข้อมูล
     * @param {string} key - คีย์ของข้อมูล
     * @param {number} id - ID ของข้อมูลที่ต้องการลบ
     * @returns {boolean} true ถ้าสำเร็จ, false ถ้าไม่สำเร็จ
     */
    static deleteItem(key, id) {
        try {
            const dataArray = this.getData(key) || [];
            const filteredArray = dataArray.filter(item => item.id !== id);
            
            if (filteredArray.length === dataArray.length) {
                console.error(`Item with id ${id} not found in ${key}`);
                return false;
            }

            this.saveData(key, filteredArray);
            return true;
        } catch (error) {
            console.error(`Error deleting item from ${key}:`, error);
            return false;
        }
    }

    /**
     * ค้นหาข้อมูลตาม ID
     * @param {string} key - คีย์ของข้อมูล
     * @param {number} id - ID ที่ต้องการค้นหา
     * @returns {Object|null} ข้อมูลที่พบ หรือ null
     */
    static findById(key, id) {
        try {
            const dataArray = this.getData(key) || [];
            return dataArray.find(item => item.id === id) || null;
        } catch (error) {
            console.error(`Error finding item in ${key}:`, error);
            return null;
        }
    }

    /**
     * กรองข้อมูลตามเงื่อนไข
     * @param {string} key - คีย์ของข้อมูล
     * @param {Function} filterFn - ฟังก์ชันสำหรับกรองข้อมูล
     * @returns {Array} อาร์เรย์ของข้อมูลที่ผ่านเงื่อนไข
     */
    static filter(key, filterFn) {
        try {
            const dataArray = this.getData(key) || [];
            return dataArray.filter(filterFn);
        } catch (error) {
            console.error(`Error filtering items in ${key}:`, error);
            return [];
        }
    }

    /**
     * ซิงค์ข้อมูลจาก data.json แบบ Smart Merge
     * - อัปเดต: Canteens, Stores จาก data.json (ข้อมูลหลัก)
     * - Merge: Complaints และ Responses (เก็บของเดิม + เพิ่มของใหม่ที่ยังไม่มี)
     * @returns {Promise<boolean>} true ถ้าสำเร็จ
     */
    static async syncWithDataJson() {
        try {
            console.log('🔄 กำลังซิงค์ข้อมูลจาก data.json...');

            // เก็บข้อมูลเดิมของผู้ใช้
            const existingComplaints = this.getData(this.KEYS.COMPLAINTS) || [];
            const existingResponses = this.getData(this.KEYS.RESPONSES) || [];
            
            console.log(`💾 ข้อมูลเดิม: ${existingComplaints.length} การร้องเรียน, ${existingResponses.length} การตอบกลับ`);

            // Fetch ข้อมูลใหม่จาก data.json
            const response = await fetch('data.json');
            
            if (!response.ok) {
                throw new Error('ไม่สามารถโหลดไฟล์ data.json ได้');
            }

            const data = await response.json();

            // อัปเดตข้อมูลหลัก (canteens, stores)
            this.saveData(this.KEYS.CANTEENS, data.canteens || []);
            this.saveData(this.KEYS.STORES, data.store || []);

            // Merge complaints (เก็บของเดิม + เพิ่มของใหม่ที่ยังไม่มี)
            const newComplaints = data.complaints || [];
            const existingIds = new Set(existingComplaints.map(c => c.id));
            const mergedComplaints = [
                ...existingComplaints, // เก็บของเดิมทั้งหมด
                ...newComplaints.filter(c => !existingIds.has(c.id)) // เพิ่มของใหม่ที่ ID ยังไม่มี
            ];

            // Merge responses (เก็บของเดิม + เพิ่มของใหม่ที่ยังไม่มี)
            const newResponses = data.responses || [];
            const existingResponseIds = new Set(existingResponses.map(r => r.id));
            const mergedResponses = [
                ...existingResponses, // เก็บของเดิมทั้งหมด
                ...newResponses.filter(r => !existingResponseIds.has(r.id)) // เพิ่มของใหม่ที่ ID ยังไม่มี
            ];

            // บันทึกข้อมูลที่ merge แล้ว
            this.saveData(this.KEYS.COMPLAINTS, mergedComplaints);
            this.saveData(this.KEYS.RESPONSES, mergedResponses);

            console.log('✅ ซิงค์ข้อมูลสำเร็จ!');
            console.log(`📊 อัปเดต: ${data.canteens?.length || 0} โรงอาหาร, ${data.store?.length || 0} ร้านอาหาร`);
            console.log(`📋 Merge: ${mergedComplaints.length} การร้องเรียน (เดิม ${existingComplaints.length} + ใหม่ ${newComplaints.length})`);
            console.log(`💬 Merge: ${mergedResponses.length} การตอบกลับ (เดิม ${existingResponses.length} + ใหม่ ${newResponses.length})`);

            return true;
        } catch (error) {
            console.error('❌ Error syncing data:', error);
            alert('เกิดข้อผิดพลาดในการซิงค์ข้อมูล: ' + error.message);
            return false;
        }
    }
}

// Export สำหรับใช้งาน (ถ้าใช้ ES6 modules)
// export default Database;

