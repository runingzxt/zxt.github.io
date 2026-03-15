<template>
  <div class="settings-page">
    <el-row :gutter="20">
      <!-- 左侧菜单 -->
      <el-col :xs="24" :sm="8" :md="6" :lg="5">
        <el-card>
          <el-menu
            :default-active="activeMenu"
            class="settings-menu"
            @select="handleMenuSelect"
          >
            <el-menu-item index="basic">
              <el-icon>
                <Setting />
              </el-icon>
              <span>基本设置</span>
            </el-menu-item>
            <el-menu-item index="security">
              <el-icon>
                <Lock />
              </el-icon>
              <span>安全设置</span>
            </el-menu-item>
            <el-menu-item index="notification">
              <el-icon>
                <Bell />
              </el-icon>
              <span>消息通知</span>
            </el-menu-item>
          </el-menu>
        </el-card>
      </el-col>

      <!-- 右侧内容 -->
      <el-col :xs="24" :sm="16" :md="18" :lg="19">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>{{ getHeaderTitle() }}</span>
            </div>
          </template>
          
          <!-- 基本设置 -->
          <div v-show="activeMenu === 'basic'">
            <el-form :model="basicForm" label-width="120px">
              <el-form-item label="系统名称">
                <el-input v-model="basicForm.systemName" placeholder="请输入系统名称" />
              </el-form-item>
              <el-form-item label="系统Logo">
                <el-upload
                  class="avatar-uploader"
                  action="#"
                  :auto-upload="false"
                  :show-file-list="false"
                >
                  <img v-if="basicForm.logo" :src="basicForm.logo" class="avatar">
                  <div v-else class="avatar-uploader-icon">
                    <el-icon>
                      <Plus />
                    </el-icon>
                  </div>
                </el-upload>
              </el-form-item>
              <el-form-item label="系统描述">
                <el-input
                  v-model="basicForm.description"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入系统描述"
                />
              </el-form-item>
              <el-form-item label="版权信息">
                <el-input v-model="basicForm.copyright" placeholder="请输入版权信息" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveBasic">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 安全设置 -->
          <div v-show="activeMenu === 'security'">
            <el-form :model="securityForm" label-width="180px">
              <el-form-item label="登录密码">
                <el-button type="primary" link @click="showPasswordDialog = true">修改密码</el-button>
              </el-form-item>
              <el-form-item label="登录失败锁定">
                <el-switch v-model="securityForm.loginLock" />
                <span class="form-tip">连续5次登录失败后锁定账户30分钟</span>
              </el-form-item>
              <el-form-item label="密码复杂度">
                <el-switch v-model="securityForm.passwordComplexity" />
                <span class="form-tip">密码必须包含大小写字母、数字和特殊字符</span>
              </el-form-item>
              <el-form-item label="会话超时时间">
                <el-input-number v-model="securityForm.sessionTimeout" :min="5" :max="120" />
                <span class="form-tip">分钟</span>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveSecurity">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 消息通知 -->
          <div v-show="activeMenu === 'notification'">
            <el-form :model="notificationForm" label-width="180px">
              <el-form-item label="邮件通知">
                <el-switch v-model="notificationForm.email" />
              </el-form-item>
              <el-form-item label="短信通知">
                <el-switch v-model="notificationForm.sms" />
              </el-form-item>
              <el-form-item label="系统消息">
                <el-switch v-model="notificationForm.system" />
              </el-form-item>
              <el-form-item label="登录提醒">
                <el-switch v-model="notificationForm.loginAlert" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveNotification">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 修改密码弹窗 -->
    <el-dialog v-model="showPasswordDialog" title="修改密码" width="400px">
      <el-form :model="passwordForm" :rules="passwordRules" label-width="100px">
        <el-form-item label="原密码" prop="oldPassword">
          <el-input v-model="passwordForm.oldPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="passwordForm.newPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showPasswordDialog = false">取消</el-button>
        <el-button type="primary" @click="changePassword">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import { Setting, Lock, Bell, Plus } from '@element-plus/icons-vue';

const activeMenu = ref('basic');

// 基本设置表单
const basicForm = reactive({
  systemName: '后台管理系统',
  logo: '',
  description: '这是一个基于 Vue 3 + TypeScript 的企业级后台管理系统',
  copyright: '© 2024 公司名称. All rights reserved.'
});

// 安全设置表单
const securityForm = reactive({
  loginLock: true,
  passwordComplexity: true,
  sessionTimeout: 30
});

// 通知设置表单
const notificationForm = reactive({
  email: true,
  sms: false,
  system: true,
  loginAlert: true
});

// 密码表单
const showPasswordDialog = ref(false);
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
});

const passwordRules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: Function) => {
        if (value !== passwordForm.newPassword) {
          callback(new Error('两次输入的密码不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

const handleMenuSelect = (index: string) => {
  activeMenu.value = index;
};

const getHeaderTitle = () => {
  switch (activeMenu.value) {
    case 'basic':
      return '基本设置';
    case 'security':
      return '安全设置';
    case 'notification':
      return '消息通知';
    default:
      return '设置';
  }
};

const saveBasic = () => {
  ElMessage.success('基本设置保存成功');
};

const saveSecurity = () => {
  ElMessage.success('安全设置保存成功');
};

const saveNotification = () => {
  ElMessage.success('通知设置保存成功');
};

const changePassword = () => {
  ElMessage.success('密码修改成功');
  showPasswordDialog.value = false;
};
</script>

<style scoped lang="scss">
.settings-page {
  .settings-menu {
    border-right: none;
  }

  .card-header {
    font-weight: 600;
  }

  .form-tip {
    margin-left: 10px;
    color: #909399;
    font-size: 12px;
  }

  .avatar-uploader {
    :deep(.el-upload) {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);

      &:hover {
        border-color: var(--el-color-primary);
      }
    }
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 100px;
    height: 100px;
    text-align: center;
    line-height: 100px;
  }

  .avatar {
    width: 100px;
    height: 100px;
    display: block;
  }
}

// 移动端适配
@media screen and (max-width: 768px) {
  .settings-page {
    .el-col {
      margin-bottom: 20px;
    }

    .el-form-item {
      .form-tip {
        display: block;
        margin-left: 0;
        margin-top: 5px;
      }
    }
  }
}
</style>