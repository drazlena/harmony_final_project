<template>
  <AdminLayout>
    <div class="profile-page">
      <div class="profile-card">
        <h1>{{ $t('myProfile') }}</h1>

        <!-- VIEW MODE -->
        <div v-if="!isEditing">
          <p><strong>{{ $t('name') }}:</strong> {{ name }}</p>
          <p><strong>{{ $t('email') }}:</strong> {{ email }}</p>
          <p v-if="organization">
            <strong>{{ $t('organization') }}:</strong> {{ organization }}
          </p>
          <p v-if="phone">
            <strong>{{ $t('phone') }}:</strong> {{ phone }}
          </p>
          <p v-if="bio">
            <strong>{{ $t('bio') }}:</strong> {{ bio }}
          </p>

          <div class="profile-actions">
            <button class="edit-btn" @click="startEditing">
              {{ $t('editProfile') }}
            </button>

            <button
              class="delete-btn"
              @click="showDeleteProfileConfirm = true"
            >
              {{ $t('deleteMyData') }}
            </button>
          </div>
        </div>

        <!-- EDIT MODE -->
        <div v-else class="edit-form">
          <label>{{ $t('name') }}</label>
          <input v-model="editName" />

          <label>{{ $t('email') }}</label>
          <input v-model="editEmail" disabled />

          <label>{{ $t('organization') }}</label>
          <input
            v-model="editOrganization"
            :placeholder="$t('optional')"
          />

          <label>{{ $t('phone') }}</label>
          <input
            v-model="editPhone"
            :placeholder="$t('optional')"
          />

          <label>{{ $t('bio') }}</label>
          <textarea
            v-model="editBio"
            :placeholder="$t('optional')"
          ></textarea>

          <div class="buttons">
            <button class="save-btn" @click="saveProfile">
              {{ $t('save') }}
            </button>

            <button class="cancel-btn" @click="cancelEdit">
              {{ $t('cancel') }}
            </button>

            <button
              class="delete-btn"
              @click="showDeleteProfileConfirm = true"
            >
              {{ $t('deleteMyData') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showDeleteProfileConfirm" class="modal-overlay">
      <div class="modal-card delete-modal">
        <h3>{{ $t('deleteProfileData') }}</h3>

        <p>
          {{ $t('deleteProfileDataConfirm') }}
        </p>

        <div class="modal-actions">
          <button
            class="cancel-btn"
            @click="showDeleteProfileConfirm = false"
          >
            {{ $t('cancel') }}
          </button>

          <button class="delete-btn" @click="deleteMyData">
            {{ $t('delete') }}
          </button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from "vue";
import AdminLayout from '../../components/admin/AdminLayout.vue'
import { getAdminAccessToken } from "../../utils/getAdminAccessToken";
// profile data
const name = ref("");
const email = ref("");
const organization = ref("");
const phone = ref("");
const bio = ref("");

// edit state
const isEditing = ref(false);
const showDeleteProfileConfirm = ref(false);
const editName = ref("");
const editEmail = ref("");
const editOrganization = ref("");
const editPhone = ref("");
const editBio = ref("");

// load profile
onMounted(async () => {
  try {
    // קודם כל נטען מ-localStorage כדי שתמיד יופיע משהו
    name.value = localStorage.getItem("harmony_admin_name") || "";
    email.value = localStorage.getItem("harmony_admin_email") || "";
    organization.value = localStorage.getItem("harmony_admin_organization") || "";
    phone.value = localStorage.getItem("harmony_admin_phone") || "";
    bio.value = localStorage.getItem("harmony_admin_bio") || "";

    // נמלא גם את שדות העריכה
    editName.value = name.value;
    editEmail.value = email.value;
    editOrganization.value = organization.value;
    editPhone.value = phone.value;
    editBio.value = bio.value;

    // אם יש אימייל, ננסה להביא נתונים מה-backend
    const emailValue = localStorage.getItem("harmony_admin_email");
    if (!emailValue) return;
    const accessToken = await getAdminAccessToken();

    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    const data = await res.json();


    if (data.ok && data.admin) {
      name.value = data.admin.name || "";
      email.value = data.admin.email || "";
      organization.value = data.admin.organizationName || "";
      phone.value = data.admin.phone || "";
      bio.value = data.admin.bio || "";

      editName.value = name.value;
      editEmail.value = email.value;
      editOrganization.value = organization.value;
      editPhone.value = phone.value;
      editBio.value = bio.value;

      // לסנכרן גם localStorage
      localStorage.setItem("harmony_admin_name", name.value);
      localStorage.setItem("harmony_admin_email", email.value);
      localStorage.setItem("harmony_admin_organization", organization.value);
      localStorage.setItem("harmony_admin_phone", phone.value);
      localStorage.setItem("harmony_admin_bio", bio.value);
    }
  } catch (err) {
    console.error("Profile load error:", err);
  }
});

// actions
const startEditing = () => {
  isEditing.value = true;
};

const cancelEdit = () => {
  isEditing.value = false;
  editName.value = name.value;
  editEmail.value = email.value;
  editOrganization.value = organization.value;
  editPhone.value = phone.value;
  editBio.value = bio.value;
};

const saveProfile = async () => {
  try {
    const accessToken = await getAdminAccessToken();

const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/profile`, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  },
  body: JSON.stringify({
    name: editName.value,
    organizationName: editOrganization.value,
    phone: editPhone.value,
    bio: editBio.value,
  }),
});

    const data = await res.json();


    if (data.ok && data.admin) {
      name.value = data.admin.name || "";
      email.value = data.admin.email || "";
      organization.value = data.admin.organizationName || "";
      phone.value = data.admin.phone || "";
      bio.value = data.admin.bio || "";

      localStorage.setItem("harmony_admin_name", name.value);
      localStorage.setItem("harmony_admin_email", email.value);
      localStorage.setItem("harmony_admin_organization", organization.value);
      localStorage.setItem("harmony_admin_phone", phone.value);
      localStorage.setItem("harmony_admin_bio", bio.value);

      isEditing.value = false;
    }
  } catch (err) {
    console.error("Save error:", err);
  }
};
const deleteMyData = async () => {
  try {
    const accessToken = await getAdminAccessToken();

const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/profile`, {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
});
    const data = await res.json();

    if (!data.ok) {
      throw new Error("Failed to delete profile");
    }

    localStorage.removeItem("harmony_admin_auth");
    localStorage.removeItem("harmony_admin_email");
    localStorage.removeItem("harmony_admin_name");
    localStorage.removeItem("harmony_admin_id");
    localStorage.removeItem("harmony_admin_organization");
    localStorage.removeItem("harmony_admin_phone");
    localStorage.removeItem("harmony_admin_bio");

    sessionStorage.clear();

    window.location.href = "/admin/login";
  } catch (err) {
    console.error("Delete profile error:", err);
    alert("Failed to delete profile.");
  }
};
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<style scoped>
.profile-page {
  min-height: calc(100vh - 20px);
  padding: 48px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: #f4f6f7;
}

.profile-card {
  width: 100%;
  max-width: 620px;
  background: white;
  padding: 36px;
  border-radius: 20px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
}

.profile-card h1 {
  margin: 0 0 24px;
  color: #10251b;
}

.profile-card p {
  margin: 0 0 14px;
  color: #24352d;
  font-size: 16px;
}

.edit-btn,
.save-btn {
  padding: 12px 18px;
  border: none;
  border-radius: 10px;
  background: #2e8b57;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.delete-btn {
  padding: 12px 18px;
  border: none;
  border-radius: 10px;
  background: #d9534f;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.delete-btn:hover {
  background: #c9302c;
}

.cancel-btn {
  padding: 12px 18px;
  border: none;
  border-radius: 10px;
  background: #e7ece9;
  color: #234532;
  font-weight: 600;
  cursor: pointer;
}

.profile-card > div:not(.edit-form) {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.profile-card > div:not(.edit-form) .edit-btn,
.profile-card > div:not(.edit-form) .delete-btn {
  margin-top: 12px;
}

.profile-card > div:not(.edit-form) .edit-btn {
  margin-right: 10px;
}

.profile-card > div:not(.edit-form)::after {
  content: "";
  display: block;
}

.profile-card > div:not(.edit-form) button {
  display: inline-block;
}

.profile-card > div:not(.edit-form) {
  gap: 0;
}

.profile-card > div:not(.edit-form) .edit-btn,
.profile-card > div:not(.edit-form) .delete-btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
}

.profile-card > div:not(.edit-form) .delete-btn {
  margin-left: 10px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.edit-form label {
  margin-top: 8px;
  font-weight: 600;
  color: #234532;
}

.edit-form input,
.edit-form textarea {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #d5ddd8;
  font-size: 15px;
}

.edit-form textarea {
  min-height: 90px;
  resize: vertical;
}

.buttons {
  display: flex;
  gap: 12px;
  margin-top: 18px;
  flex-wrap: wrap;
}

.buttons button {
  min-width: 130px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 9999;
}

.modal-card {
  width: 100%;
  max-width: 520px;
  background: white;
  border-radius: 22px;
  padding: 2rem;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.18);
}

.modal-card h3 {
  margin-top: 0;
  color: #111;
}

.modal-card p {
  line-height: 1.45;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-start;
  margin-top: 24px;
}

.modal-actions .cancel-btn,
.modal-actions .delete-btn {
  width: 120px;
  height: 46px;
  margin: 0;
}

.profile-actions {
  display: flex;
  gap: 14px;
  margin-top: 28px;
  align-items: center;
  flex-wrap: wrap;
}

.profile-actions .edit-btn,
.profile-actions .delete-btn {
  width: 150px;
  min-height: 48px;
  margin: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.15;
}

 .profile-page {
    padding: 24px 12px;
    align-items: flex-start;
  }

  .profile-card {
    width: 100%;
    max-width: 360px;
    padding: 28px 22px;
    box-sizing: border-box;
    text-align: center;
  }

  .profile-card h1 {
    font-size: 2rem;
    line-height: 1.2;
    margin-bottom: 28px;
  }

  .profile-card p {
    text-align: center;
    word-break: normal;
    overflow-wrap: anywhere;
    line-height: 1.4;
  }

 .profile-actions {
  display: flex;
  gap: 14px;
  margin-top: 28px;
  align-items: center;
  flex-wrap: wrap;
}

.profile-actions .edit-btn,
.profile-actions .delete-btn {
  width: 150px;
  min-height: 48px;
  margin: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.15;
}
@media (max-width: 700px) {
  .profile-card {
    padding: 36px 24px;
  }

  .profile-card h1 {
    margin-bottom: 40px;
  }

.profile-card p {
  text-align: right;
  margin-bottom: 18px;
  line-height: 1.5;
}

.profile-card strong {
  display: inline;
  margin-bottom: 0;
}

  .profile-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    margin-top: 28px;
    width: 100%;
  }

  .profile-actions .edit-btn,
  .profile-actions .delete-btn {
    width: 240px;
    max-width: 100%;
    min-width: 240px;
    height: 58px;
    margin: 0;
    padding: 0 16px;
    box-sizing: border-box;

    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 12px;
    font-size: 15px;
    line-height: 1.2;
  }

  .profile-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-actions .edit-btn,
.profile-actions .delete-btn {
  margin-left: auto !important;
  margin-right: auto !important;
}


}
@media (max-width: 700px) {
  .profile-card p {
    margin-bottom: 18px;
    line-height: 1.5;
  }

  html[dir="ltr"] .profile-card p {
    text-align: left;
  }

  html[dir="rtl"] .profile-card p {
    text-align: right;
  }

  .profile-card strong {
    display: inline;
    margin-bottom: 0;
  }
}

</style>

