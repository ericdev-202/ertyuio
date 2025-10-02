import React, { useState, useEffect } from 'react';
import '../../css/styles.css';

const Dashadmin = ({ children }) => {
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Dark Mode Toggle
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');
    allSideMenu.forEach(item => {
      const li = item.parentElement;
      item.addEventListener('click', function () {
        allSideMenu.forEach(i => i.parentElement.classList.remove('active'));
        li.classList.add('active');
      });
    });
  }, []);

  const toggleSidebar = () => {
    setSidebarHidden(prev => !prev);
  };

  return (
    <>
      <link
        href='https://unpkg.com/boxicons@2.0.9/css/boxicons.min.css'
        rel='stylesheet'
      />

      <section id="sidebar" className={sidebarHidden ? 'hide' : ''}>
        <a href="#" className="brand">
          <i className='bx bxs-smile'></i>
          <span className="text">Geomird</span>
        </a>
        <ul className="side-menu top">
          <li className="active">
            <a href="/home">
              <i className='bx bxs-dashboard'></i>
              <span className="text">Dashboard</span>
            </a>
          </li>
          <li>
            <a href="/newclient">
              <i className='bx bxs-user'></i>
              <span className="text">New Client</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className='bx bxs-doughnut-chart'></i>
              <span className="text">Analytics</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className='bx bxs-message-dots'></i>
              <span className="text">Message</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className='bx bxs-group'></i>
              <span className="text">Team</span>
            </a>
          </li>
        </ul>
        <ul className="side-menu">
          <li>
            <a href="#">
              <i className='bx bxs-cog'></i>
              <span className="text">Settings</span>
            </a>
          </li>
          <li>
            <a href="#" className="logout">
              <i className='bx bxs-log-out-circle'></i>
              <span className="text">Logout</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="content">
        <nav>
          <div onClick={toggleSidebar} style={{ cursor: 'pointer' }}>
            <i className='bx bx-menu'></i>
          </div>
          <a href="#" className="nav-link">Categories</a>
          <form action="#">
            <div className="form-input">
              <input type="search" placeholder="Search..." />
              <button type="submit" className="search-btn"><i className='bx bx-search'></i></button>
            </div>
          </form>
          <input
            type="checkbox"
            id="switch-mode"
            hidden
            checked={darkMode}
            onChange={() => setDarkMode(prev => !prev)}
          />
          <label htmlFor="switch-mode" className="switch-mode"></label>
          <a href="#" className="notification">
            <i className='bx bxs-bell'></i>
            <span className="num">8</span>
          </a>
          <a href="#" className="profile">
            <i className='bx bxs-user'></i>
          </a>
        </nav>

        <main className="main-scroll">
          {children}
        </main>
      </section>
    </>
  );
};

export default Dashadmin;
