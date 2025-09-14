export default class ModalContentProvider {
    constructor() {
      this.modalContents = {
        aboutMe: {
          title: 'About me',
          description: 'project 3d  avatart sprint0',
        },
        projects: {
          title: 'Projects',
          description: 'avatar  loading three js  redux zustand GLB',
        },
        contactMe: {
          title: 'Contact Me',
          description: 'ayoubjobs.2019@gmail.com  +21629966019',
        },
      }
    }
  
    getModalInfo(portalName) {
      return this.modalContents[portalName];
    }
  }
  