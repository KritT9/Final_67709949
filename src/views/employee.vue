<template>
  <div class="container mt-4">
    <h2 class="mb-3">Employee list</h2>
    
    <div class="container my-5">
      <div class="row">
      <div  v-for="employee in employees" :key="employee.emp_id" class="col-md-4 mb-4">
        <div class="card shadow-sm mb-4">
          <img :src="'http://localhost:8081/final_67709949/api_php/uploads/' + employee.image"
            width="200"
            height="200"
            class="card-img-top"
            :alt="first_name">
          <div class="card-body text-center">
            <h5 class="card-title">{{ employee.first_name }} {{ employee.last_name }}</h5>
            <p class="card-text">Phone : {{ employee.phone }} </p>
          </div>
        </div>
      </div>
      </div>
      </div>
    <div v-if="loading" class="text-center"><p>กำลังโหลดข้อมูล...</p></div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";

export default {
  name: "EmployeeList",
  setup() {
    const employees = ref([]);
    const loading = ref(true);
    const error = ref(null);

    const fetchEmployees = async () => {
      try {
        const res = await fetch("http://localhost:8081/final_67709949/api_php/employee.php");
        const data = await res.json();
        employees.value = data.success ? data.data : [];
      } catch (err) {
        error.value = err.message;
      } finally {
        loading.value = false;
      }
    };

    const deleteEmployee = async (id) => {
      if (!confirm("คุณแน่ใจหรือไม่ที่จะลบพนักงานนี้?")) return;

      const formData = new FormData();
      formData.append("action", "delete");
      formData.append("emp_id", id);

      try {
        const res = await fetch("http://localhost:8081/final_67709949/api_php/employee.php", {
          method: "POST",
          body: formData
        });
        const result = await res.json();
        if (result.message) {
          alert(result.message);
          employees.value = employees.value.filter(e => e.emp_id !== id);
        } else if (result.error) {
          alert(result.error);
        }
      } catch (err) {
        alert(err.message);
      }
    };

    onMounted(fetchEmployees);

    return {
      employees,
      loading,
      error,
      deleteEmployee
    };
  }
};
</script>
