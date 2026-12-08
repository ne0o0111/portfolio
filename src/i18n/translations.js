const translations = {
  en: {
    nav: {
      skills: "Skills",
      experience: "Work Experiences",
      personalProjects: "Personal",
      projects: "Projects",
      resume: "Resume",
      contact: "Contact Me"
    },
    greeting: {
      contactMe: "Contact me",
      downloadResume: "Download my resume"
    },
    skills: {
      proficiency: "Proficiency"
    },
    education: {
      title: "Education"
    },
    experience: {
      title: "Experiences",
      viewDetails: "View details",
      viewDetailsHint: "View details →",
      keyResponsibilities: "Key responsibilities",
      projects: "Projects",
      close: "Close",
      closeModal: "Close modal"
    },
    projects: {
      title: "Big Projects",
      subtitle: "SELECTED PRODUCTS AND APPS FROM MY WORK"
    },
    contact: {
      title: "Contact Me",
      subtitle:
        "Discuss a project or just want to say hi? My inbox is open for all.",
      emailViaGmail: "Email via Gmail",
      github: "GitHub",
      facebook: "Facebook"
    },
    footer: {
      rights: "All rights reserved."
    },
    lang: {
      en: "EN",
      vi: "VI",
      switchTo: "Switch language"
    }
  },
  vi: {
    nav: {
      skills: "Kỹ năng",
      experience: "Kinh nghiệm",
      personalProjects: "Cá nhân",
      projects: "Dự án",
      resume: "CV",
      contact: "Liên hệ"
    },
    greeting: {
      contactMe: "Liên hệ",
      downloadResume: "Tải CV của tôi"
    },
    skills: {
      proficiency: "Thành thạo"
    },
    education: {
      title: "Học vấn"
    },
    experience: {
      title: "Kinh nghiệm",
      viewDetails: "Xem chi tiết",
      viewDetailsHint: "Xem chi tiết →",
      keyResponsibilities: "Trách nhiệm chính",
      projects: "Dự án",
      close: "Đóng",
      closeModal: "Đóng"
    },
    projects: {
      title: "Dự án nổi bật",
      subtitle: "CÁC SẢN PHẨM VÀ ỨNG DỤNG TIÊU BIỂU"
    },
    contact: {
      title: "Liên hệ",
      subtitle:
        "Muốn thảo luận dự án hoặc chào hỏi? Hộp thư của tôi luôn sẵn sàng.",
      emailViaGmail: "Gửi email qua Gmail",
      github: "GitHub",
      facebook: "Facebook"
    },
    footer: {
      rights: "Đã đăng ký bản quyền."
    },
    lang: {
      en: "EN",
      vi: "VI",
      switchTo: "Đổi ngôn ngữ"
    }
  }
};

export default translations;

export function getTranslation(lang, path) {
  const parts = path.split(".");
  let cur = translations[lang] || translations.en;
  for (let i = 0; i < parts.length; i++) {
    if (cur == null) return path;
    cur = cur[parts[i]];
  }
  return cur != null ? cur : path;
}
