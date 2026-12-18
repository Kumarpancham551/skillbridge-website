import { useEffect, useRef, useState } from 'react';
import { COURSES } from '../data/courses';

function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    if (!selectedCourse) return;
    previouslyFocusedRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCourse(null);
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [selectedCourse]);

  const closeModal = () => setSelectedCourse(null);

  const openSyllabus = (course) => {
    setSelectedSlot(course.slots[0]);
    setSelectedCourse(course);
  };

  const applyForCourse = (course, slot = course.slots[0]) => {
    setSelectedCourse(null);
    window.dispatchEvent(new CustomEvent('skillbridge:course-enquiry', {
      detail: { courseId: course.id, slot },
    }));
    window.setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <section className="courses-section" id="courses">
      <div className="courses-wrap">
        <div className="courses-heading">
          <div>
            <span className="courses-eyebrow">OUR TRAINING PROGRAMS</span>
            <h2>Explore Our Computer Courses</h2>
          </div>
          <p>Choose a career-oriented course and learn with practical training, expert guidance and placement-focused skills.</p>
        </div>

        <div className="course-grid">
          {COURSES.map((course) => (
            <article className="course-card" key={course.id}>
              <div className="course-card-top">
                <div><span>{course.number}.</span> {course.duration}</div>
                <div className="course-level">{course.level}</div>
              </div>
              <h3>{course.title}</h3>
              <p className="course-title-hi">{course.titleHi}</p>
              <p className="course-fee">{course.fee}</p>
              <p className="course-summary">{course.summary}</p>
              <ul className="course-modules">
                {course.modules.map((module) => <li key={module}>{module}</li>)}
              </ul>
              <div className="course-actions">
                <button type="button" className="syllabus-button" onClick={() => openSyllabus(course)}>View Syllabus <span aria-hidden="true">↗</span></button>
                <button type="button" className="apply-button" onClick={() => applyForCourse(course)}>Apply Now</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div className="course-modal-backdrop" role="presentation" onMouseDown={closeModal}>
          <div ref={modalRef} className="course-modal" role="dialog" aria-modal="true" aria-labelledby="course-modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-meta"><span>{selectedCourse.duration}</span><i>•</i><span>{selectedCourse.level}</span></div>
                <h3 id="course-modal-title">{selectedCourse.title}</h3>
                <p>{selectedCourse.titleHi}</p>
                <strong className="modal-fee">{selectedCourse.fee}</strong>
              </div>
              <button ref={closeButtonRef} type="button" className="modal-close" onClick={closeModal} aria-label="Close syllabus">×</button>
            </div>
            <div className="modal-body">
              <p className="modal-summary">{selectedCourse.summary}</p>
              <h4>Curriculum Modules</h4>
              <div className="modal-module-grid">
                {selectedCourse.modules.map((module, index) => (
                  <div className="modal-module" key={module}><span>{String(index + 1).padStart(2, '0')}</span><p>{module}</p></div>
                ))}
              </div>
              <h4>What You Will Achieve</h4>
              <ul className="modal-outcomes">
                {selectedCourse.outcomes.map((outcome) => <li key={outcome}><span>✓</span>{outcome}</li>)}
              </ul>
              <h4 className="batch-title"><span className="clock-icon">◷</span> Available Batch Timings</h4>
              <div className="batch-list">
                {selectedCourse.slots.map((slot) => (
                  <button type="button" key={slot} className={selectedSlot === slot ? 'batch-button active' : 'batch-button'} onClick={() => setSelectedSlot(slot)}>{slot}</button>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <p>Selected batch: <strong>{selectedSlot}</strong></p>
              <button type="button" className="modal-enroll" onClick={() => applyForCourse(selectedCourse, selectedSlot)}>Enroll in {selectedCourse.title}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Courses;
