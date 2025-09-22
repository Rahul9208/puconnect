document.addEventListener("DOMContentLoaded", async () => {

  const departmentsList = document.getElementById('departments-list');



  try {

    const response = await fetch('http://localhost:3000/api/departments');

    if (!response.ok) {

      throw new Error('Failed to fetch departments.');

    }

    const departments = await response.json();



    // Clear any existing content

    departmentsList.innerHTML = '';

   

    if (departments.length === 0) {

      departmentsList.innerHTML = '<p>No departments found.</p>';

    } else {

      departments.forEach(dept => {

        const departmentCard = document.createElement('div');

        departmentCard.className = 'department-card';

        departmentCard.innerHTML = `<h3>${dept.department}</h3>`;

        departmentsList.appendChild(departmentCard);

      });

    }



  } catch (error) {

    console.error('Error fetching departments:', error);

    departmentsList.innerHTML = `<p>An error occurred while loading departments.</p>`;

  }

});