// 주요 스크립트가 담길 파일
document.addEventListener('DOMContentLoaded', () => {
  console.log('반도체 인재양성 부트캠프 웹사이트 초기화 완료');

  // 모바일 햄버거 메뉴 토글 로직
  const btnMenu = document.querySelector('.btn-menu');
  const gnb = document.querySelector('.gnb');

  if (btnMenu && gnb) {
    btnMenu.addEventListener('click', () => {
      gnb.classList.toggle('is-open');
    });
  }

  // 공지사항 검색 필터링 로직
  const searchInput = document.getElementById('noticeSearch');
  const noticeItems = document.querySelectorAll('.notice-item');

  if (searchInput && noticeItems.length > 0) {
    searchInput.addEventListener('input', (e) => {
      const keyword = e.target.value.toLowerCase();
      noticeItems.forEach(item => {
        const title = item.querySelector('.notice-title').textContent.toLowerCase();
        if (title.includes(keyword)) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // 페이드인 애니메이션 - Intersection Observer
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
  });

  // 맨 위로 가기 버튼 로직
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 커리큘럼 아코디언 토글 로직
  const microCard = document.getElementById('microCard');
  const microAccordion = document.getElementById('microAccordion');
  
  if (microCard && microAccordion && typeof curriculumData !== 'undefined') {
    microCard.addEventListener('click', (e) => {
      if (e.target.closest('.btn-card')) return; // 바로 신청 버튼 클릭 시 무시
      
      const isVisible = microAccordion.style.display === 'block';
      microAccordion.style.display = isVisible ? 'none' : 'block';
      
      if (!isVisible && microAccordion.innerHTML === '') {
        renderCurriculum(microAccordion, curriculumData);
      }
      
      if (!isVisible) {
        // 부드럽게 스크롤 맞추기
        setTimeout(() => {
          microAccordion.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    });
  }

  function renderCurriculum(container, data) {
    let ht = '';
    data.forEach(levelBlock => {
      ht += `<div class="curriculum-level-block">
               <div class="curriculum-level">${levelBlock.level}</div>
               <div class="curriculum-courses">`;
      levelBlock.items.forEach(course => {
        ht += `<div class="curriculum-course">
                 <div class="course-pill">${course.title}</div>
                 <p class="course-goal"><strong>교육목표: </strong>${course.goal}</p>
                 <div class="table-responsive">
                   <table class="curriculum-table">
                     <thead>
                       <tr>
                         <th>구분</th>
                         <th>교과목명</th>
                         <th>개설시기(학년/학기)</th>
                         <th>시수</th>
                         <th>학점</th>
                         ${course.table[0].extra ? '<th>이수기준</th>' : ''}
                       </tr>
                     </thead>
                     <tbody>`;
        course.table.forEach(row => {
          ht += `<tr>
                   <td>${row.type}</td>
                   <td>${row.name}</td>
                   <td>${row.semester}</td>
                   <td>${row.duration}</td>
                   <td>${row.credit}</td>
                   ${row.extra ? `<td>${row.extra}</td>` : ''}
                 </tr>`;
        });
        ht += `</tbody></table></div>`;
        if (course.completion) {
          ht += `<p class="course-meta"><strong>이수기준: </strong>${course.completion}</p>`;
        }
        if (course.job) {
          ht += `<p class="course-meta"><strong>취업관련직무: </strong>${course.job}</p>`;
        }
        ht += `</div>`;
      });
      ht += `</div></div>`;
    });
    container.innerHTML = ht;
  }
});
