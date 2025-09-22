document.addEventListener('DOMContentLoaded', function() {

      // Toggle profile dropdown

      const profilePic = document.getElementById('profilePic');

      const dropdown = document.querySelector('.dropdown');

     

      profilePic.addEventListener('click', function(e) {

        e.stopPropagation();

        dropdown.classList.toggle('hidden');

      });

     

      document.addEventListener('click', function() {

        dropdown.classList.add('hidden');

      });

     

      // Filter functionality

      const filterItems = document.querySelectorAll('.filter-item');

     

      filterItems.forEach(item => {

        item.addEventListener('click', function() {

          filterItems.forEach(i => i.classList.remove('active'));

          this.classList.add('active');

          // In a real app, this would filter the announcements

        });

      });

     

      // Simulate loading announcements

      const announcementsGrid = document.querySelector('.announcements-grid');

     

      // Simulate loading from API

      setTimeout(() => {

        // This would be replaced with actual API call

        console.log('Announcements loaded');

      }, 1000);

    });