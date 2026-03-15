<template>
  <div class="attendance-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>签到打卡</span>
        </div>
      </template>
      
      <el-form :model="attendanceForm" :rules="attendanceRules" label-width="120px" ref="formRef" class="attendance-form">
        <!-- 平台 -->
        <el-form-item label="平台" prop="platform">
          <el-select v-model="attendanceForm.platform" placeholder="请选择平台" disabled>
            <el-option label="微信小程序" value="weapp" />
            <el-option label="Web" value="web" />
            <el-option label="APP" value="app" />
          </el-select>
        </el-form-item>
        
        <!-- 位置信息 -->
        <el-form-item label="位置信息" class="location-info">
          <div class="location-row">
            <el-form-item label="纬度" prop="sj0101" class="location-item">
              <el-input v-model="attendanceForm.sj0101" placeholder="请输入纬度" />
            </el-form-item>
            <el-form-item label="经度" prop="sj0102" class="location-item">
              <el-input v-model="attendanceForm.sj0102" placeholder="请输入经度" />
            </el-form-item>
          </div>
          <el-form-item label="地址" prop="sj0104">
            <el-input v-model="attendanceForm.sj0104" placeholder="请输入地址" type="textarea" :rows="2" />
          </el-form-item>
        </el-form-item>
        
        <!-- 项目名称 -->
        <el-form-item label="项目名称" prop="sj0105">
          <el-input v-model="attendanceForm.sj0105" placeholder="请输入项目名称" />
        </el-form-item>
        
        <!-- 提交按钮 -->
        <el-form-item class="form-actions">
          <el-button type="primary" :loading="loading" @click="submitAttendance">提交签到</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { post } from '../utils/request';

const formRef = ref();
const loading = ref(false);

// 签到表单
const attendanceForm = reactive({
  platform: 'weapp',
  sj0101: '',
  sj0102: '',
  sj0104: '',
  sj0105: ''
});

// 表单验证规则
const attendanceRules = {
  platform: [{ required: true, message: '请选择平台', trigger: 'blur' }],
  sj0101: [{ required: true, message: '请输入纬度', trigger: 'blur' }],
  sj0102: [{ required: true, message: '请输入经度', trigger: 'blur' }],
  sj0104: [{ required: true, message: '请输入地址', trigger: 'blur' }],
  sj0105: [{ required: true, message: '请输入项目名称', trigger: 'blur' }]
};





// 提交签到
const submitAttendance = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true;
      try {
        // 调用签到API
        // const response = await post('/api/attendance/sign', attendanceForm);
        
        // 模拟签到成功
        await new Promise(resolve => setTimeout(resolve, 1000));
        ElMessage.success('签到成功');
        
        // 重置表单
        resetForm();
      } catch (error) {
        ElMessage.error('签到失败，请重试');
      } finally {
        loading.value = false;
      }
    }
  });
};

// 重置表单
const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields();
    // 恢复默认值
    attendanceForm.platform = 'weapp';
  }
};



onMounted(() => {
  // 页面加载时的初始化操作
});
</script>

<style scoped lang="scss">
.attendance-page {
  max-width: 100%;
  padding: 0 20px;
  
  .card-header {
    font-weight: 600;
  }
  
  .attendance-form {
    width: 100%;
    
    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
      
      .el-button {
        flex: 1;
        max-width: 150px;
      }
    }
  }
  
  .location-info {
    .location-row {
      display: flex;
      gap: 20px;
      margin-bottom: 15px;
      
      .location-item {
        flex: 1;
      }
    }
  }
}

// 平板设备适配
@media screen and (max-width: 992px) {
  .attendance-page {
    padding: 0 15px;
    
    .attendance-form {
      label-width: 100px;
      
      .form-actions {
        .el-button {
          max-width: 120px;
        }
      }
    }
  }
}

// 移动端适配
@media screen and (max-width: 768px) {
  .attendance-page {
    padding: 0 10px;
    
    .attendance-form {
      label-width: 80px;
      
      .form-actions {
        flex-direction: column;
        
        .el-button {
          max-width: 100%;
          width: 100%;
        }
      }
    }
    
    .location-info {
      .location-row {
        flex-direction: column;
        gap: 0;
        margin-bottom: 0;
        
        .location-item {
          margin-bottom: 15px;
        }
      }
    }
  }
}

// 小屏幕手机适配
@media screen and (max-width: 480px) {
  .attendance-page {
    .attendance-form {
      label-width: 70px;
      
      .el-form-item__label {
        font-size: 12px;
      }
      
      .el-input,
      .el-select {
        width: 100%;
      }
    }
  }
}
</style>