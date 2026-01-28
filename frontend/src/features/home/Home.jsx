import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Trayectoria from './components/Trayectoria';
import Contact from './components/Contact';
import SEO from '@components/SEO';
import apiClient from '@services/apiClient';
import { setSettings } from '@store/slices/dataSlice';

const Home = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await apiClient.get('/settings');
        const settingsData = response.data;

        let settingsObj = {};
        if (settingsData && Array.isArray(settingsData)) {
          settingsObj = settingsData.reduce((acc, curr) => {
            acc[curr.setting_key] = curr.setting_value;
            return acc;
          }, {});
        } else if (settingsData && typeof settingsData === 'object') {
          settingsObj = settingsData;
        }

        dispatch(setSettings(settingsObj));
      } catch (err) {
        console.error('Failed to fetch settings', err);
      }
    };
    fetchSettings();
  }, [dispatch]);

  return (
    <div className="flex flex-col">
      <SEO
        title="Home"
        description="Software Architect & Full Stack Developer Portfolio. Engineering high-performance digital experiences."
        keywords="React, Developer, Portfolio, Software Architect, Full Stack"
      />
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="trayectoria">
        <Trayectoria />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
