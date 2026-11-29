/* ================================================================
   CAREPLUS MEDICAL CENTER — SCRIPT.JS
   ================================================================
   PRESENTATION GUIDE — THE SIX JAVASCRIPT TOPICS IN THIS FILE

   Tip: press Ctrl+F and search for "TOPIC 1", "TOPIC 2", ... to
   jump straight to each topic while recording your video.

   TOPIC 1: VARIABLES         → const, let, var
   TOPIC 2: OBJECTS           → the `hospital` object (+ doctor, department
                                and appointment objects built in Topic 5)
   TOPIC 3: ARRAYS            → services, doctors, departments, faqs,
                                appointmentSlots (+ forEach, map, filter,
                                find, push, some, includes)
   TOPIC 4: FUNCTIONS         → displayDoctors(), searchDoctor(),
                                filterDoctors(), displayDepartments(),
                                validateAppointment(), bookAppointment(),
                                displayAppointments() ...
   TOPIC 5: FACTORY PATTERN   → createDoctor(), createDepartment(),
                                createAppointment()
   TOPIC 6: SINGLETON PATTERN → class HospitalManager (HospitalManager.getInstance())

   After the six topics there are two more parts:
   - PAGE SETUP: connects the functions to buttons, forms and inputs.
   - DEMO PAGE: the code that powers js-demo.html.

   This one file is shared by every page of the website. Each page
   only runs the code for elements that exist on that page.
   ================================================================ */


/* ================================================================
   ⭐ TOPIC 1: JAVASCRIPT VARIABLES
   ----------------------------------------------------------------
   WHAT: A variable is a named container that stores a value.
   WHERE: This section (top of the file). The variables are then used
          by the pages, e.g. appointmentCount is shown on appointment.html
          and js-demo.html.
   WHY: Storing the hospital name, phone number, etc. in ONE place means
        we can reuse them everywhere and change them in only one spot.

   - const → for values that should NOT be reassigned.
   - let   → for values that WILL change while the website is used.
   - var   → the old way of declaring variables. We only use it to show
             the difference (it is function-scoped, not block-scoped).
   ================================================================ */

// const: fixed hospital information. Trying to reassign these causes an error.
const hospitalName = 'CarePlus Medical Center';   // string
const emergencyNumber = '911';                    // string
const hospitalPhone = '+63 (32) 123-4567';        // string
const hospitalEmail = 'info@careplus.ph';         // string
const hospitalAddress = '123 Health Ave, Cebu City'; // string
const appointmentStorageKey = 'careplusAppointments'; // name used to save demo data in the browser

// let: values that change while the website is being used.
let appointmentCount = 0;      // number  → goes up every time an appointment is booked
let isHospitalOpen = true;     // boolean → true or false
let selectedDepartment = 'all'; // string  → the department chosen in the doctors filter

// var: old-style variable. Use it only to explain the difference with let/const.
var siteVersion = '2.0';       // (the demo page shows var vs let scope)


/* ================================================================
   ⭐ TOPIC 2: OBJECTS
   ----------------------------------------------------------------
   WHAT: An object groups related data (properties) and actions
         (methods) together as key–value pairs.
   WHERE: The `hospital` object below. More objects (doctors,
          departments, appointments) are created in TOPIC 5 by factory
          functions, and every one of them is used by the website.
   WHY: One `hospital` object keeps the name, address, phone, and so on
        together, so the pages can read them with hospital.phone, etc.

   Dot notation:      hospital.name
   Bracket notation:  hospital['name']
   ================================================================ */

const hospital = {
  // Properties: data that describes the hospital.
  name: hospitalName,          // copied from the const variable above
  location: 'Cebu City',
  address: hospitalAddress,
  phone: hospitalPhone,
  email: hospitalEmail,
  emergencyNumber,             // short form of emergencyNumber: emergencyNumber
  openingHours: '24/7',

  // Method: a function stored inside an object.
  // `this` means "the object this method belongs to".
  getInfo() {
    return `${this.name} · ${this.location} · ${this.openingHours}`;
  }
};


/* ================================================================
   ⭐ TOPIC 3: ARRAYS
   ----------------------------------------------------------------
   WHAT: An array is an ordered list of values, written with [ ].
   WHERE: The arrays below. They are displayed by the display
          functions in TOPIC 4.
   WHY: Lists of doctors, departments and services can grow. Arrays +
        loops let us show them on the page without writing HTML by hand.

   Array methods used in this project:
     map()      → turns each item into something else (e.g. HTML cards)
     filter()   → keeps only the items that match a condition
     find()     → returns the FIRST item that matches
     forEach()  → runs code once for every item
     push()     → adds new items to the end of the array
     some()     → true if at least one item matches
     includes() → checks if a value is in an array or text
   ================================================================ */

// Array of objects (written directly with { } — an "object literal").
const services = [
  { name: 'General Consultation', department: 'General Medicine', description: 'Comprehensive check-up and diagnosis.', icon: 'fa-user-md' },
  { name: 'Cardiology',           department: 'Heart Care',       description: 'Advanced heart care and monitoring.',   icon: 'fa-heartbeat' },
  { name: 'Pediatrics',           department: 'Pediatrics',       description: 'Specialized care for children.',        icon: 'fa-child' },
  { name: 'Laboratory',           department: 'Diagnostic',       description: 'Full lab tests and screening.',         icon: 'fa-flask' },
  { name: 'Diagnostic Imaging',   department: 'Diagnostic',       description: 'X-ray, MRI, CT scans.',                 icon: 'fa-x-ray' },
  { name: 'Dental Care',          department: 'Dental',           description: 'Oral health and surgery.',              icon: 'fa-tooth' },
  { name: 'Physical Therapy',     department: 'Rehab',            description: 'Rehabilitation and mobility.',          icon: 'fa-walking' }
];

// Array of objects for the FAQ page.
const faqs = [
  { q: 'What services does the hospital provide?', a: 'We offer general consultation, emergency care, cardiology, pediatrics, lab, imaging, dental, and rehab.' },
  { q: 'How can I book an appointment?', a: 'Use the appointment form above or call us at +63 (32) 123-4567.' },
  { q: 'What should I bring to my appointment?', a: 'Bring a valid ID, insurance card, and any relevant medical records.' },
  { q: 'What are the hospital hours?', a: 'CarePlus is open 24/7, including holidays.' },
  { q: 'Where is the emergency department?', a: 'The emergency entrance is at the north wing, accessible from Health Ave.' }
];

// Array of strings: the available appointment time slots (24-hour format).
const appointmentSlots = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

// Array of strings: day names. Index 0 = Sunday ... 6 = Saturday (same as Date.getDay()).
const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// These two arrays start EMPTY. They are filled by loadHospitalData()
// (see TOPIC 5) using push() and the factory functions.
const doctors = [];      // will hold doctor objects
const departments = [];  // will hold department objects


/* ================================================================
   ⭐ TOPIC 4: FUNCTIONS
   ----------------------------------------------------------------
   WHAT: A function is a reusable block of code that does one job.
         It can take PARAMETERS (inputs) and RETURN a value (output).
   WHERE: This whole section. The functions are connected to the
          website in the PAGE SETUP section (buttons, search box,
          filter dropdown, forms).
   WHY: Instead of repeating code, we write it once and call it
        whenever we need it.

   Two kinds of functions here:
     1) "Logic" functions → take inputs and RETURN a result
        (searchDoctor, getFilteredDoctors, validateAppointment ...)
     2) "Display" functions → change what the user sees on the page
        (displayDoctors, displayDepartments, displayAppointments ...)
   ================================================================ */

/* ---------- 4.1 Small helper functions (parameters + return values) ---------- */

// Takes a date text like "2026-12-01" and RETURNS a day name like "Tue".
function getDayName(dateText) {
  return weekdayNames[new Date(`${dateText}T00:00:00`).getDay()];
}

// Takes an hour like 15 and RETURNS "3PM".
function formatHour(hour) {
  return `${hour % 12 || 12}${hour < 12 ? 'AM' : 'PM'}`;
}

// RETURNS today's date as "YYYY-MM-DD" (used so nobody books a past date).
function getTodayText() {
  return new Date().toLocaleDateString('en-CA');
}

// Makes user-typed text safe before it is placed inside HTML.
function escapeHTML(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// find() returns the first doctor whose name matches, or undefined.
function findDoctorByName(doctorName) {
  return doctors.find((doctor) => doctor.name === doctorName);
}

// find() returns the first department whose name matches, or undefined.
function findDepartmentByName(departmentName) {
  return departments.find((department) => department.name === departmentName);
}

// Shows a message under a form. isSuccess = true makes it green instead of red.
function showFormMessage(element, message, isSuccess = false) {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle('success', isSuccess);
}

/* ---------- 4.2 Doctors: search, filter and display ---------- */

// SEARCH: returns the doctors whose name, specialization or department
// contains the keyword. The second parameter has a default value.
function searchDoctor(keyword, doctorList = doctors) {
  const search = keyword.trim().toLowerCase();
  // filter() keeps only the doctors that match.
  return doctorList.filter((doctor) =>
    doctor.name.toLowerCase().includes(search) ||
    doctor.specialization.toLowerCase().includes(search) ||
    doctor.department.toLowerCase().includes(search)
  );
}

// FILTER + SEARCH together. Pure logic: takes inputs, returns an array.
function getFilteredDoctors(keyword, departmentName) {
  const doctorsInDepartment = departmentName === 'all'
    ? doctors
    : doctors.filter((doctor) => doctor.department === departmentName);
  return searchDoctor(keyword, doctorsInDepartment);
}

// DISPLAY: map() turns every doctor object into a block of HTML.
function displayDoctors(doctorList = doctors) {
  const container = document.getElementById('doctorContainer');
  if (!container) return;

  if (doctorList.length === 0) {
    container.innerHTML = '<p class="empty-message">No doctors match your search.</p>';
    return;
  }

  container.innerHTML = doctorList.map((doctor) => `
    <div class="card doctor-card">
      <div class="doctor-card-top">
        <div class="doctor-avatar"><i class="fas fa-user-md"></i></div>
        <span class="availability-tag"><span class="status-dot"></span> ${doctor.getSchedule()}</span>
      </div>
      <h3>${doctor.name}</h3>
      <p class="doctor-spec"><strong>${doctor.specialization}</strong></p>
      <p class="doctor-meta"><i class="fas fa-building"></i> ${doctor.department} · ${doctor.getSchedule()}</p>
      <p class="doctor-bio">${doctor.bio}</p>
      <div class="card-footer">
        <span class="badge">${doctor.department}</span>
        <a href="appointment.html" class="card-action-link">Book Visit <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
  `).join('');
}

// Called when the user types in the search box or changes the filter.
function filterDoctors() {
  const searchInput = document.getElementById('doctorSearch');
  const filterInput = document.getElementById('doctorFilter');
  if (!searchInput || !filterInput) return;

  selectedDepartment = filterInput.value;   // update the `let` variable from Topic 1
  const results = getFilteredDoctors(searchInput.value, selectedDepartment);
  displayDoctors(results);

  const countText = document.getElementById('doctorResultCount');
  if (countText) {
    countText.textContent = `Showing ${results.length} of ${doctors.length} doctors`;
  }
}

// Fills the department filter using map() on the departments array.
function populateDoctorFilter() {
  const filterInput = document.getElementById('doctorFilter');
  if (!filterInput) return;

  // Only list departments that actually have doctors.
  const departmentsWithDoctors = departments.filter((department) => department.getDoctorCount() > 0);
  filterInput.innerHTML = '<option value="all">All Departments</option>' +
    departmentsWithDoctors.map((department) => `<option value="${department.name}">${department.name}</option>`).join('');
}

/* ---------- 4.3 Departments: display ---------- */

function displayDepartments() {
  const container = document.getElementById('deptContainer');
  if (!container) return;

  container.innerHTML = departments.map((department) => {
    const doctorNames = department.assignedDoctors.length > 0
      ? department.assignedDoctors.join(', ')
      : 'No doctors assigned yet';
    return `
      <div class="card dept-card">
        <div class="dept-card-header">
          <div class="card-icon-box"><i class="fas fa-building"></i></div>
          <span class="dept-contact"><i class="fas fa-phone"></i> ${department.contact}</span>
        </div>
        <h3>${department.name}</h3>
        <p>${department.description}</p>
        <p class="dept-doctors"><strong>Doctors:</strong> ${doctorNames}</p>
        <span class="badge">${department.getDoctorCount()} doctor(s) · ${department.acceptsAppointments ? 'Takes appointments' : 'Walk-in / emergency'}</span>
      </div>
    `;
  }).join('');
}

/* ---------- 4.4 Services and FAQ (existing features) ---------- */

function displayServices(serviceArray = services) {
  const container = document.getElementById('serviceContainer');
  if (!container) return;

  if (serviceArray.length === 0) {
    container.innerHTML = '<p class="empty-message">No services match your search.</p>';
    return;
  }

  // data-name stores the service name so a click can look it up later.
  container.innerHTML = serviceArray.map((service) => `
    <div class="card service-card" data-name="${service.name}">
      <div class="card-icon-box"><i class="fas ${service.icon}"></i></div>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <div class="card-footer">
        <span class="badge">${service.department}</span>
        <span class="service-hint">View Details <i class="fas fa-chevron-right"></i></span>
      </div>
    </div>
  `).join('');
}

function filterServices() {
  const searchInput = document.getElementById('serviceSearch');
  const filterInput = document.getElementById('serviceFilter');
  if (!searchInput || !filterInput) return;
  const search = searchInput.value.toLowerCase();
  const department = filterInput.value;
  // .filter() returns only the services that match all conditions
  const filtered = services.filter((service) =>
    (department === 'all' || service.department === department) &&
    (service.name.toLowerCase().includes(search) || service.description.toLowerCase().includes(search))
  );
  displayServices(filtered);
}

function displayFAQs() {
  const container = document.getElementById('faqContainer');
  if (!container) return;
  container.innerHTML = faqs.map((item, index) => `
    <div class="faq-item" data-index="${index}">
      <div class="faq-question"><span>${item.q}</span> <i id="faqIcon${index}" class="fas fa-chevron-down"></i></div>
      <div class="faq-answer" id="faqAnswer${index}">${item.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(index) {
  const answer = document.getElementById(`faqAnswer${index}`);
  const icon = document.getElementById(`faqIcon${index}`);
  if (!answer || !icon) return;
  answer.classList.toggle('open');
  icon.classList.toggle('fa-chevron-down');
  icon.classList.toggle('fa-chevron-up');
}

/* ---------- 4.5 Appointment: dropdowns, validation, booking, display ---------- */

// Fills the Department, Time and Doctor dropdowns of the appointment form
// using the arrays from Topic 3.
function populateAppointmentForm() {
  const deptSelect = document.getElementById('patDept');
  const timeSelect = document.getElementById('patTime');
  const dateInput = document.getElementById('patDate');
  if (!deptSelect || !timeSelect) return;

  // Only departments that accept appointments (Emergency does not).
  const bookableDepartments = departments.filter((department) => department.acceptsAppointments);
  deptSelect.innerHTML = '<option value="">Select</option>' +
    bookableDepartments.map((department) => `<option value="${department.name}">${department.name}</option>`).join('');

  // One option for each slot in the appointmentSlots array.
  timeSelect.innerHTML = '<option value="">Select</option>' +
    appointmentSlots.map((slot) => `<option value="${slot}">${slot}</option>`).join('');

  if (dateInput) dateInput.min = getTodayText();   // cannot pick a past date
  updateDoctorDropdown();
}

// Shows only the doctors of the chosen department (or all doctors if none chosen).
function updateDoctorDropdown() {
  const select = document.getElementById('patDoctor');
  const deptSelect = document.getElementById('patDept');
  if (!select) return;

  const chosenDepartment = deptSelect ? deptSelect.value : '';
  const availableDoctors = chosenDepartment
    ? doctors.filter((doctor) => doctor.department === chosenDepartment)
    : doctors;

  select.innerHTML = '<option value="">Any</option>' +
    availableDoctors.map((doctor) => `<option value="${doctor.name}">${doctor.name}</option>`).join('');
}

// Reads the appointment form and RETURNS the values as a plain object.
function getAppointmentFormData() {
  const readValue = (id) => {
    const field = document.getElementById(id);
    return field ? field.value.trim() : '';
  };
  return {
    patientName: readValue('patName'),
    age: readValue('patAge'),
    contact: readValue('patContact'),
    email: readValue('patEmail'),
    department: readValue('patDept'),
    doctorName: readValue('patDoctor'),
    appointmentDate: readValue('patDate'),
    appointmentTime: readValue('patTime'),
    reason: readValue('patReason')
  };
}

// VALIDATION: takes the form data and RETURNS an array of error messages.
// An empty array means the data is valid.
function validateAppointment(data) {
  const errors = [];   // we add (push) a message for every problem we find

  if (data.patientName.length < 2) errors.push('Patient name is required.');

  const ageNumber = Number(data.age);
  if (!data.age || !Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 120) {
    errors.push('Enter a valid age between 1 and 120.');
  }

  if (!/^[0-9+()\-\s]{7,20}$/.test(data.contact)) errors.push('Enter a valid contact number.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Valid email is required.');

  const department = findDepartmentByName(data.department);
  if (!department || !department.acceptsAppointments) errors.push('Please select a department.');

  if (!data.appointmentDate) {
    errors.push('Please select a date.');
  } else if (data.appointmentDate < getTodayText()) {
    errors.push('The appointment date cannot be in the past.');
  }

  if (!appointmentSlots.includes(data.appointmentTime)) errors.push('Please select a time.');

  // Extra checks only when a specific doctor was chosen.
  if (data.doctorName) {
    const doctor = findDoctorByName(data.doctorName);
    if (!doctor) {
      errors.push('The selected doctor was not found.');
    } else {
      if (department && doctor.department !== department.name) {
        errors.push(`${doctor.name} does not work in ${department.name}.`);
      }
      if (data.appointmentDate && appointmentSlots.includes(data.appointmentTime)) {
        const dayName = getDayName(data.appointmentDate);
        const hour = parseInt(data.appointmentTime, 10);
        if (!doctor.isAvailable(dayName, hour)) {
          errors.push(`${doctor.name} is only available ${doctor.getSchedule()}.`);
        } else if (hospitalManager().isSlotTaken(doctor.name, data.appointmentDate, data.appointmentTime)) {
          errors.push('That time slot is already booked for this doctor.');
        }
      }
    }
  }

  return errors;
}

// BOOKING: validate → create the appointment with the FACTORY → save it with the SINGLETON.
function bookAppointment() {
  const errorDiv = document.getElementById('apptError');
  const confirmation = document.getElementById('apptConfirmation');
  const details = document.getElementById('apptDetails');
  const countDisplay = document.getElementById('apptCountDisplay');
  const form = document.getElementById('appointmentForm');
  if (!errorDiv || !confirmation || !details || !countDisplay || !form) return;

  const formData = getAppointmentFormData();
  const errors = validateAppointment(formData);

  if (errors.length > 0) {
    showFormMessage(errorDiv, errors.join('\n'));
    return;
  }

  const appointment = createAppointment(formData);         // TOPIC 5: factory creates the object
  const manager = hospitalManager();                       // TOPIC 6: the one shared manager
  manager.addAppointment(appointment);
  appointmentCount = manager.getAppointmentCount();        // TOPIC 1: update the `let` variable

  countDisplay.textContent = appointment.id;
  details.innerHTML = `
    <p><strong>${escapeHTML(appointment.patientName)}</strong> · ${escapeHTML(appointment.age)} yrs</p>
    <p>${escapeHTML(appointment.department)} · ${escapeHTML(appointment.doctorName)}</p>
    <p>${escapeHTML(appointment.appointmentDate)} at ${escapeHTML(appointment.appointmentTime)} · Status: ${escapeHTML(appointment.status)}</p>
    <p>Contact: ${escapeHTML(appointment.contact)} · ${escapeHTML(appointment.email)}</p>
    <p>Reason: ${escapeHTML(appointment.reason)}</p>
  `;
  confirmation.style.display = 'block';

  form.reset();
  updateDoctorDropdown();
  displayAppointments();
  showFormMessage(errorDiv, 'Appointment saved in this browser (demo only)!', true);
  setTimeout(() => showFormMessage(errorDiv, ''), 4000);
}

// Shows every appointment stored in the manager (newest first).
function displayAppointments() {
  const list = document.getElementById('appointmentList');
  const summary = document.getElementById('appointmentSummary');
  if (!list) return;

  const savedAppointments = hospitalManager().getAppointments();
  if (summary) summary.textContent = `Total appointments saved: ${savedAppointments.length}`;

  if (savedAppointments.length === 0) {
    list.innerHTML = '<p class="empty-message">No appointments yet. Book one using the form above.</p>';
    return;
  }

  // [...array] makes a copy so reverse() does not change the original array.
  list.innerHTML = [...savedAppointments].reverse().map((appointment) => `
    <div class="card appointment-item">
      <h3>#${appointment.id} · ${escapeHTML(appointment.patientName)}</h3>
      <p>${escapeHTML(appointment.department)} · ${escapeHTML(appointment.doctorName)}</p>
      <p>${escapeHTML(appointment.appointmentDate)} at ${escapeHTML(appointment.appointmentTime)}</p>
      <span class="badge">${escapeHTML(appointment.status)}</span>
    </div>
  `).join('');
}

// Removes all demo appointments saved in this browser.
function clearAppointments() {
  hospitalManager().clearAppointments();
  appointmentCount = 0;
  displayAppointments();
}

/* ---------- 4.6 Shared hospital information (uses the Singleton) ---------- */

// Finds every element with a data-hospital="..." attribute and fills it
// with the value from the shared manager's hospital object.
function displayHospitalInfo() {
  const info = hospitalManager().info;
  document.querySelectorAll('[data-hospital]').forEach((element) => {
    const fieldName = element.dataset.hospital;   // e.g. "phone"
    if (info[fieldName] !== undefined) element.textContent = info[fieldName];
  });
}

/* ---------- 4.7 Contact form, emergency modal, menu (existing features) ---------- */

function submitContact() {
  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const message = document.getElementById('contactMsg');
  const error = document.getElementById('contactError');
  if (!name || !email || !message || !error) return;

  const nameValue = name.value.trim();
  const emailValue = email.value.trim();
  const messageValue = message.value.trim();

  if (!nameValue || !emailValue || !messageValue) { showFormMessage(error, 'All fields are required.'); return; }
  if (!emailValue.includes('@')) { showFormMessage(error, 'Valid email required.'); return; }

  showFormMessage(error, 'Message sent! (demo)', true);
  document.getElementById('contactForm').reset();
  setTimeout(() => showFormMessage(error, ''), 3000);
}

function openEmergencyModal() {
  const modal = document.getElementById('emergencyModal');
  if (modal) modal.style.display = 'flex';
}

function closeEmergencyModal() {
  const modal = document.getElementById('emergencyModal');
  if (modal) modal.style.display = 'none';
}

function setActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    if (link.getAttribute('href') === currentPath) link.classList.add('active');
  });
}


/* ================================================================
   ⭐ TOPIC 5: FACTORY PATTERN
   ----------------------------------------------------------------
   WHAT: A factory function creates and returns objects.
         It is NOT a class and it does not need the `new` keyword.
   WHERE: createDoctor(), createDepartment() and createAppointment()
          below. They are used by loadHospitalData() (doctors and
          departments), by bookAppointment() (appointments), by the
          HospitalManager (when it reloads saved appointments), and by
          the Factory demo on js-demo.html.
   WHY: Every doctor (or department, or appointment) must have the SAME
        structure. The factory builds that structure in ONE place, so we
        never repeat the same object code and never forget a property.
        It can also add automatic values (an id) and default values.

   Without a factory we would copy and paste a big { ... } every time.
   With a factory we just write: createDoctor('Dr. Ana', 'Dermatologist', 'Dermatology')
   ================================================================ */

// The factories use these counters to give every new object its own id.
let nextDoctorId = 1;
let nextDepartmentId = 1;
let nextAppointmentId = 1;

// ---------- Factory 1: DoctorFactory ----------
// Inputs: name, specialization, department (+ optional availability and bio).
// Output: a doctor object with an id, properties and two methods.
function createDoctor(
  name,
  specialization,
  department,
  availability = { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], startHour: 9, endHour: 17 },
  bio = 'CarePlus medical professional.'
) {
  return {
    id: nextDoctorId++,           // automatic id: 1, 2, 3 ...
    name,
    specialization,
    department,
    availability,                 // object: { days: [...], startHour, endHour }
    bio,

    // Method: text like "Mon, Wed 9AM-3PM"
    getSchedule() {
      const dayText = this.availability.days.length === 7 ? 'Daily' : this.availability.days.join(', ');
      return `${dayText} ${formatHour(this.availability.startHour)}-${formatHour(this.availability.endHour)}`;
    },

    // Method: is this doctor working on that day name and hour?
    isAvailable(dayName, hour) {
      return this.availability.days.includes(dayName) &&
        hour >= this.availability.startHour &&
        hour < this.availability.endHour;
    }
  };
}

// ---------- Factory 2: DepartmentFactory ----------
// Output: a department object that keeps a list of assigned doctor names.
function createDepartment(name, description, contact, acceptsAppointments = true) {
  return {
    id: nextDepartmentId++,
    name,
    description,
    contact,
    acceptsAppointments,
    assignedDoctors: [],          // array of doctor names

    // Method: add a doctor to this department (no duplicates).
    addDoctor(doctor) {
      if (!this.assignedDoctors.includes(doctor.name)) {
        this.assignedDoctors.push(doctor.name);
      }
    },

    getDoctorCount() {
      return this.assignedDoctors.length;
    }
  };
}

// ---------- Factory 3: AppointmentFactory ----------
// Input: one object with the booking details (written with { } by the caller).
// Output: a complete appointment object with default values filled in.
// It is also used to rebuild appointments loaded from localStorage, because
// saved data loses its methods and the factory adds them back.
function createAppointment({
  id,
  patientName,
  age,
  contact,
  email,
  department,
  doctorName,
  appointmentDate,
  appointmentTime,
  reason,
  status,
  createdAt
}) {
  // Keep the id counter ahead of any id we are given.
  const appointmentId = id || nextAppointmentId;
  nextAppointmentId = Math.max(nextAppointmentId, appointmentId + 1);

  return {
    id: appointmentId,
    patientName,
    age,
    contact,
    email,
    department,
    doctorName: doctorName || 'Any available doctor',  // default value
    appointmentDate,
    appointmentTime,
    reason: reason || 'N/A',                           // default value
    status: status || 'Pending',                       // new appointments start as Pending
    createdAt: createdAt || new Date().toISOString(),

    // Method: one-line description of the appointment.
    getSummary() {
      return `#${this.id} ${this.patientName} — ${this.department} with ${this.doctorName} on ${this.appointmentDate} at ${this.appointmentTime} (${this.status})`;
    }
  };
}

// ---------- Using the factories to build the hospital data ----------
// push() adds the objects created by the factories into the arrays from Topic 3.
// This runs only once, even if it is called again.
function loadHospitalData() {
  if (doctors.length > 0) return;

  doctors.push(
    createDoctor('Dr. John Santos',   'Cardiologist',         'Cardiology',       { days: ['Mon', 'Wed'],        startHour: 9,  endHour: 15 }, 'Expert in interventional cardiology.'),
    createDoctor('Dr. Carla Mendoza', 'Cardiologist',         'Cardiology',       { days: ['Tue', 'Fri'],        startHour: 8,  endHour: 14 }, 'Focuses on heart-health screening.'),
    createDoctor('Dr. Maria Cruz',    'Pediatrician',         'Pediatrics',       { days: ['Tue', 'Thu'],        startHour: 10, endHour: 16 }, 'Caring pediatrician with 15 years experience.'),
    createDoctor('Dr. Ana Reyes',     'Dermatologist',        'Dermatology',      { days: ['Mon', 'Fri'],        startHour: 8,  endHour: 14 }, 'Skin health and aesthetic procedures.'),
    createDoctor('Dr. Luis Tan',      'Surgeon',              'Surgery',          { days: ['Wed', 'Fri'],        startHour: 7,  endHour: 13 }, 'General and laparoscopic surgery.'),
    createDoctor('Dr. Paolo Garcia',  'General Practitioner', 'General Medicine', { days: ['Mon', 'Tue', 'Thu'], startHour: 8,  endHour: 16 }, 'Check-ups and everyday health concerns.'),
    createDoctor('Dr. Elena Ramos',   'Radiologist',          'Radiology',        { days: ['Tue', 'Thu'],        startHour: 9,  endHour: 15 }, 'Imaging and scan interpretation.'),
    createDoctor('Dr. Rafael Lim',    'Emergency Physician',  'Emergency',        { days: [...weekdayNames],     startHour: 8,  endHour: 16 }, 'Leads the day-shift emergency team.')
  );

  departments.push(
    createDepartment('Emergency',        '24/7 critical care and trauma.',     '911',       false),
    createDepartment('Cardiology',       'Heart diagnostics and treatment.',   'ext. 2201'),
    createDepartment('Pediatrics',       'Child wellness and immunizations.',  'ext. 3302'),
    createDepartment('Radiology',        'Imaging and radiology services.',    'ext. 4403'),
    createDepartment('Dermatology',      'Skin, hair and nail care.',          'ext. 5504'),
    createDepartment('Surgery',          'General and laparoscopic surgery.',  'ext. 6605'),
    createDepartment('General Medicine', 'Check-ups and primary care.',        'ext. 7706')
  );

  // forEach() + find(): put every doctor into the department they belong to.
  doctors.forEach((doctor) => {
    const department = findDepartmentByName(doctor.department);
    if (department) department.addDoctor(doctor);
  });
}


/* ================================================================
   ⭐ TOPIC 6: SINGLETON PATTERN
   ----------------------------------------------------------------
   WHAT: A Singleton guarantees that ONLY ONE instance of a class
         ever exists, and every part of the program shares it.
   WHERE: class HospitalManager below. Get it with
          HospitalManager.getInstance() (the short helper hospitalManager()
          does the same). It is used by:
            - appointment.html (saving and listing appointments)
            - contact.html and index.html (shared hospital information)
            - js-demo.html (proves both requests return the same object)
   WHY: The hospital info and the appointment list must be the SAME
        everywhere. If every part of the code created its own manager,
        they could disagree. One shared instance keeps the data consistent.

   HOW IT WORKS:
     1) A static property `instance` remembers the one object.
     2) The constructor checks: "Do we already have an instance?"
        If yes → return the existing one instead of making a new one.
     3) getInstance() creates the object only the first time.
   So HospitalManager.getInstance() === HospitalManager.getInstance() is true,
   and even `new HospitalManager()` gives back the same object.
   ================================================================ */

class HospitalManager {
  static instance = null;       // the ONE shared instance is stored here
  static timesRequested = 0;    // how many times someone asked for it (for the demo)

  constructor() {
    // If an instance already exists, return it instead of creating another one.
    if (HospitalManager.instance) {
      return HospitalManager.instance;
    }

    // These lines run only ONCE in the whole program.
    this.info = hospital;                          // shared hospital information (Topic 2)
    this.appointments = [];                        // shared appointment list (Topic 3)
    this.createdAt = new Date().toLocaleTimeString();
    this.loadAppointments();

    HospitalManager.instance = this;
  }

  // The official way to get the manager.
  static getInstance() {
    HospitalManager.timesRequested += 1;
    if (!HospitalManager.instance) {
      new HospitalManager();      // the constructor stores itself in HospitalManager.instance
    }
    return HospitalManager.instance;
  }

  // Add a new appointment object and save the list.
  addAppointment(appointment) {
    this.appointments.push(appointment);
    this.saveAppointments();
  }

  getAppointments() {
    return this.appointments;
  }

  getAppointmentCount() {
    return this.appointments.length;
  }

  // some() is true if at least one appointment has the same doctor, date and time.
  isSlotTaken(doctorName, appointmentDate, appointmentTime) {
    return this.appointments.some((appointment) =>
      appointment.doctorName === doctorName &&
      appointment.appointmentDate === appointmentDate &&
      appointment.appointmentTime === appointmentTime &&
      appointment.status !== 'Cancelled'
    );
  }

  clearAppointments() {
    this.appointments = [];
    this.saveAppointments();
  }

  // localStorage is a small storage area inside the browser (no server needed).
  saveAppointments() {
    try {
      localStorage.setItem(appointmentStorageKey, JSON.stringify(this.appointments));
    } catch (error) {
      console.warn('Could not save appointments (localStorage unavailable).', error);
    }
  }

  loadAppointments() {
    try {
      const savedText = localStorage.getItem(appointmentStorageKey);
      const savedList = savedText ? JSON.parse(savedText) : [];
      // Saved data has no methods, so the FACTORY rebuilds each appointment object.
      this.appointments = Array.isArray(savedList) ? savedList.map((item) => createAppointment(item)) : [];
    } catch (error) {
      console.warn('Could not load saved appointments.', error);
      this.appointments = [];
    }
  }
}

// Short helper so the rest of the code can write hospitalManager().
function hospitalManager() {
  return HospitalManager.getInstance();
}


/* ================================================================
   PAGE SETUP — CONNECTING THE FUNCTIONS TO THE WEBSITE
   ----------------------------------------------------------------
   Each init function below adds event listeners (instead of inline
   onclick="..." in the HTML). Each one first checks that the element
   exists, so the same script.js can safely run on every page.
   Each init function is called exactly once, so no listener is
   added twice.
   ================================================================ */

function initMobileMenu() {
  const button = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (!button || !links) return;

  const setMenuOpen = (isOpen) => {
    links.classList.toggle('show', isOpen);
    button.setAttribute('aria-expanded', String(isOpen));
    const icon = button.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars', !isOpen);
      icon.classList.toggle('fa-times', isOpen);
    }
  };

  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    setMenuOpen(!links.classList.contains('show'));
  });

  // Close the mobile menu after selecting a navigation link.
  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Close the mobile menu when clicking outside or pressing Escape.
  document.addEventListener('click', (event) => {
    if (links.classList.contains('show') && !links.contains(event.target) && !button.contains(event.target)) {
      setMenuOpen(false);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('show')) {
      setMenuOpen(false);
    }
  });
}

function initEmergencyModal() {
  const modal = document.getElementById('emergencyModal');
  if (!modal) return;

  const openButton = document.getElementById('openEmergencyBtn');
  const closeButton = document.getElementById('closeEmergencyBtn');
  if (openButton) openButton.addEventListener('click', openEmergencyModal);
  if (closeButton) closeButton.addEventListener('click', closeEmergencyModal);

  // Clicking the dark background (outside the white box) also closes it.
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeEmergencyModal();
  });
}

function initServicesPage() {
  const container = document.getElementById('serviceContainer');
  if (!container) return;

  displayServices();
  const searchInput = document.getElementById('serviceSearch');
  const filterInput = document.getElementById('serviceFilter');
  if (searchInput) searchInput.addEventListener('input', filterServices);
  if (filterInput) filterInput.addEventListener('change', filterServices);

  // One listener on the container handles clicks on every card (event delegation).
  container.addEventListener('click', (event) => {
    const card = event.target.closest('.card[data-name]');
    if (!card) return;
    const service = services.find((item) => item.name === card.dataset.name);
    if (service) alert(`${service.name}: ${service.description}`);
  });
}

function initDoctorsPage() {
  if (!document.getElementById('doctorContainer')) return;

  populateDoctorFilter();
  filterDoctors();      // shows all doctors at the start
  const searchInput = document.getElementById('doctorSearch');
  const filterInput = document.getElementById('doctorFilter');
  if (searchInput) searchInput.addEventListener('input', filterDoctors);
  if (filterInput) filterInput.addEventListener('change', filterDoctors);
}

function initDepartmentsPage() {
  if (document.getElementById('deptContainer')) displayDepartments();
}

function initFaqPage() {
  const container = document.getElementById('faqContainer');
  if (!container) return;
  displayFAQs();
  container.addEventListener('click', (event) => {
    const item = event.target.closest('.faq-item');
    if (item) toggleFAQ(item.dataset.index);
  });
}

function initAppointmentPage() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  populateAppointmentForm();
  appointmentCount = hospitalManager().getAppointmentCount();
  displayAppointments();

  // The form's submit event runs when the button is clicked or Enter is pressed.
  form.addEventListener('submit', (event) => {
    event.preventDefault();     // stop the page from reloading
    bookAppointment();
  });

  const deptSelect = document.getElementById('patDept');
  if (deptSelect) deptSelect.addEventListener('change', updateDoctorDropdown);

  const clearButton = document.getElementById('clearAppointmentsBtn');
  if (clearButton) clearButton.addEventListener('click', clearAppointments);
}

function initContactPage() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitContact();
  });
}


/* ================================================================
   DEMO PAGE — CODE THAT POWERS js-demo.html
   ----------------------------------------------------------------
   Each function below shows one concept LIVE. They reuse the real
   functions, arrays and objects of the website (nothing is faked).
   Helper: setOutput() writes text into an element if it exists.
   ================================================================ */

function setOutput(elementId, text) {
  const element = document.getElementById(elementId);
  if (element) element.textContent = text;
}

// Adds a click listener to a button only if the button exists.
function onClick(elementId, handler) {
  const element = document.getElementById(elementId);
  if (element) element.addEventListener('click', handler);
}

/* ---------- Demo 1: Variables ---------- */

function renderDemoVariables() {
  setOutput('demo-hospital-name', hospitalName);
  setOutput('demo-appt-count', appointmentCount);
  setOutput('demo-is-open', isHospitalOpen ? 'Yes' : 'No');
  setOutput('demo-emergency', emergencyNumber);
  setOutput('demo-selected-dept', selectedDepartment);
  setOutput('demo-site-version', siteVersion);
}

// Tries to change a const (error!) and a let (works).
function demoConstVsLet() {
  let constResult;
  try {
    hospitalName = 'Another Hospital';       // const cannot be reassigned → throws an error
    constResult = 'const changed (this should never happen)';
  } catch (error) {
    constResult = `const hospitalName → ${error.name}: ${error.message}`;
  }

  selectedDepartment = 'Cardiology';          // let CAN be reassigned
  setOutput('demo-const-output', `${constResult}\nlet selectedDepartment → changed to "${selectedDepartment}"`);
  setOutput('demo-selected-dept', selectedDepartment);
}

// Shows that var ignores the { } block but let does not.
function demoVarVsLetScope() {
  if (true) {
    var varInsideBlock = 'visible outside the block';
    let letInsideBlock = 'visible only inside the block';
  }
  const letResult = typeof letInsideBlock === 'undefined' ? 'NOT accessible outside the block' : 'accessible';
  setOutput('demo-scope-output', `var → ${varInsideBlock}\nlet → ${letResult}`);
}

/* ---------- Demo 2: Objects ---------- */

function renderDemoObject() {
  const box = document.getElementById('demo-hospital-object');
  if (!box) return;

  // Object.keys() returns an array of the object's property names.
  const keys = Object.keys(hospital).filter((key) => key !== 'getInfo');
  box.innerHTML = keys.map((key) => `
    <p><strong>hospital.${key}</strong> → <span class="demo-value">${hospital[key]}</span></p>
  `).join('') +
    `<p style="margin-top:12px;"><strong>hospital.getInfo()</strong> → <span class="demo-value">${hospital.getInfo()}</span></p>`;
}

function demoShowDoctorObject() {
  const doctor = doctors[0];
  // JSON.stringify prints the data; methods are called separately.
  setOutput('demo-object-output',
    `${JSON.stringify(doctor, null, 2)}\n\n` +
    `doctor.getSchedule() → ${doctor.getSchedule()}\n` +
    `doctor.isAvailable('Mon', 10) → ${doctor.isAvailable('Mon', 10)}`);
}

/* ---------- Demo 3: Arrays ---------- */

function renderDemoArrays() {
  const list = document.getElementById('demo-services-list');
  if (!list) return;

  setOutput('demo-array-length', `${services.length} items`);
  // map() turns each service object into a card.
  list.innerHTML = services.map((service) => `
    <div class="card">
      <i class="fas ${service.icon}"></i>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <span class="badge">${service.department}</span>
    </div>
  `).join('');
}

// Runs one array method on the doctors array and prints the result.
function runArrayDemo(methodName) {
  let message = '';

  if (methodName === 'forEach') {
    const lines = [];
    doctors.forEach((doctor, index) => lines.push(`${index + 1}. ${doctor.name}`));
    message = `forEach() visited every doctor:\n${lines.join('\n')}`;
  } else if (methodName === 'map') {
    const names = doctors.map((doctor) => doctor.name);
    message = `map() created a new array of names:\n[${names.join(', ')}]`;
  } else if (methodName === 'filter') {
    const department = document.getElementById('demoArrayDept').value;
    const matches = doctors.filter((doctor) => doctor.department === department);
    message = `filter() kept doctors in ${department} (${matches.length}):\n${matches.map((doctor) => doctor.name).join(', ') || 'none'}`;
  } else if (methodName === 'find') {
    const name = document.getElementById('demoFindName').value.trim().toLowerCase();
    const found = doctors.find((doctor) => doctor.name.toLowerCase().includes(name));
    message = found
      ? `find() returned the FIRST match:\n${found.name} — ${found.specialization}`
      : 'find() returned undefined (no doctor matches).';
  } else if (methodName === 'push') {
    const before = doctors.length;
    doctors.push(createDoctor('Dr. Demo Visitor', 'General Practitioner', 'General Medicine'));
    message = `push() added a doctor to the END of the array.\nLength before: ${before}, after: ${doctors.length}\n(This is temporary — it disappears when you reload the page.)`;
  }

  setOutput('demo-array-output', message);
}

/* ---------- Demo 4: Functions ---------- */

// Function with a parameter and a return value.
function greetPatient(name) {
  return `Hello, ${name}! Welcome to ${hospitalName}.`;
}

function calculateAge(birthYear) {
  const currentYear = new Date().getFullYear();   // built-in JS function
  return currentYear - birthYear;
}

function countDoctors() {
  return doctors.length;   // .length is an array property
}

function demoGreet() {
  setOutput('demo-greet-output', greetPatient('Juan Dela Cruz'));
}

function demoCalculateAge() {
  setOutput('demo-age-output', `A person born in 1995 is ${calculateAge(1995)} years old.`);
}

function demoCountDoctors() {
  setOutput('demo-count-output', `There are ${countDoctors()} doctors in the doctors array.`);
}

// Uses the same searchDoctor() function as the Doctors page.
function demoSearchDoctor() {
  const keyword = document.getElementById('demoSearchInput').value;
  const results = searchDoctor(keyword);
  setOutput('demo-search-output',
    results.length > 0
      ? `searchDoctor("${keyword}") returned ${results.length}:\n${results.map((doctor) => `${doctor.name} (${doctor.specialization})`).join('\n')}`
      : `searchDoctor("${keyword}") returned an empty array.`);
}

// Uses the same validateAppointment() function as the Appointment page,
// with deliberately wrong sample data.
function demoValidateAppointment() {
  const badData = { patientName: '', age: '200', contact: 'abc', email: 'not-an-email', department: '', doctorName: '', appointmentDate: '', appointmentTime: '', reason: '' };
  const errors = validateAppointment(badData);
  setOutput('demo-validate-output', `validateAppointment() returned ${errors.length} errors:\n- ${errors.join('\n- ')}`);
}

/* ---------- Demo 5: Factory pattern ---------- */

function demoCreateDoctor() {
  const name = document.getElementById('demoFactName').value.trim() || 'Dr. Sample';
  const specialization = document.getElementById('demoFactSpec').value.trim() || 'General Practitioner';
  const department = document.getElementById('demoFactDept').value;
  const doctor = createDoctor(name, specialization, department);   // ← the factory call
  setOutput('demo-factory-output',
    `createDoctor("${name}", "${specialization}", "${department}")\n\n` +
    `${JSON.stringify(doctor, null, 2)}\n\n` +
    `Keys: ${Object.keys(doctor).join(', ')}\n` +
    'Click again: the id goes up by 1 and the structure stays the same.');
}

function demoCreateDepartment() {
  const department = createDepartment('Neurology', 'Brain and nerve care.', 'ext. 8807');
  setOutput('demo-factory-output',
    `createDepartment("Neurology", ...)\n\n${JSON.stringify(department, null, 2)}\n\n` +
    `Keys: ${Object.keys(department).join(', ')}`);
}

function demoCreateAppointment() {
  const appointment = createAppointment({
    patientName: 'Sample Patient', age: '30', contact: '0917 000 0000', email: 'sample@example.com',
    department: 'Cardiology', appointmentDate: getTodayText(), appointmentTime: '09:00'
  });
  setOutput('demo-factory-output',
    `createAppointment({ ... })  (not saved)\n\n${JSON.stringify(appointment, null, 2)}\n\n` +
    `Keys: ${Object.keys(appointment).join(', ')}\n` +
    `getSummary() → ${appointment.getSummary()}\n` +
    'Missing values (doctorName, reason, status) were filled in by the factory.');
}

/* ---------- Demo 6: Singleton pattern ---------- */

function demoSingleton() {
  const managerA = HospitalManager.getInstance();   // first request
  const managerB = HospitalManager.getInstance();   // second request
  const managerC = new HospitalManager();           // even `new` returns the same object

  setOutput('demo-singleton-output',
    `managerA === managerB → ${managerA === managerB}\n` +
    `managerA === managerC (made with "new") → ${managerA === managerC}\n` +
    `getInstance() has been requested ${HospitalManager.timesRequested} times, but the manager was created only once (at ${managerA.createdAt}).\n` +
    `Shared hospital: ${managerA.info.getInfo()}\n` +
    `Appointments in the shared manager: ${managerB.getAppointmentCount()} (the same list the Appointment page uses)`);
}

// Connects every demo button to its function (called once).
function initDemoPage() {
  if (!document.getElementById('demo-hospital-name')) return;

  // Fill the department dropdowns used by the demos.
  const departmentOptions = departments.map((department) => `<option value="${department.name}">${department.name}</option>`).join('');
  ['demoArrayDept', 'demoFactDept'].forEach((id) => {
    const select = document.getElementById(id);
    if (select) select.innerHTML = departmentOptions;
  });

  appointmentCount = hospitalManager().getAppointmentCount();
  renderDemoVariables();
  renderDemoObject();
  renderDemoArrays();

  onClick('demoConstBtn', demoConstVsLet);
  onClick('demoScopeBtn', demoVarVsLetScope);
  onClick('demoDoctorObjBtn', demoShowDoctorObject);
  document.querySelectorAll('[data-array-demo]').forEach((button) => {
    button.addEventListener('click', () => runArrayDemo(button.dataset.arrayDemo));
  });
  onClick('demoGreetBtn', demoGreet);
  onClick('demoAgeBtn', demoCalculateAge);
  onClick('demoCountBtn', demoCountDoctors);
  onClick('demoSearchBtn', demoSearchDoctor);
  onClick('demoValidateBtn', demoValidateAppointment);
  onClick('demoFactDoctorBtn', demoCreateDoctor);
  onClick('demoFactDeptBtn', demoCreateDepartment);
  onClick('demoFactApptBtn', demoCreateAppointment);
  onClick('demoSingletonBtn', demoSingleton);
}


/* ================================================================
   INITIALIZATION
   ----------------------------------------------------------------
   DOMContentLoaded runs AFTER the HTML has fully loaded, so every
   element is guaranteed to exist before we touch it.
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1) Build the data first (factories + push) because the pages need it.
  loadHospitalData();

  // 2) Features shared by all pages.
  initMobileMenu();
  initEmergencyModal();
  setActiveNavLink();
  displayHospitalInfo();

  // 3) Page-specific features (each one checks that its elements exist).
  initServicesPage();
  initDoctorsPage();
  initDepartmentsPage();
  initFaqPage();
  initAppointmentPage();
  initContactPage();
  initDemoPage();

  // Console logs — useful to show in your video (press F12 → Console).
  const manager = hospitalManager();
  console.log(`🏥 ${manager.info.getInfo()} | Emergency: ${manager.info.emergencyNumber}`);
  console.log(`📅 Total appointments saved: ${manager.getAppointmentCount()}`);
  console.log(`🕒 Hospital open? ${isHospitalOpen ? 'Yes' : 'No'}`);
  console.log(`🔒 Singleton check: ${HospitalManager.getInstance() === HospitalManager.getInstance()}`);
});
