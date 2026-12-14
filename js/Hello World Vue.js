const { createApp } = Vue;

createApp({
  data() {
    return {
      photos: [
        { id: 1, src: 'images/photo1.jpg', caption: 'Photo 1' },
        { id: 2, src: 'images/photo2.jpg', caption: 'Photo 2' },
        { id: 3, src: 'images/photo3.jpg', caption: 'Photo 3' },
        { id: 4, src: 'images/photo4.jpg', caption: 'Photo 4' }
      ]
    };
  }
}).mount('#app');
