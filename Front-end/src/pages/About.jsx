import React from "react";
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-5">
          {/* Grille principale */}
          <div className="grid md:grid-cols-2 gap-10 lg:gap-20 mb-5">
            {/* Section Notre mission */}
            <div className="order-1 md:order-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">
                {t('about.missionTitle')}
              </h1>
              <p className="text-gray-700 leading-relaxed">
                {t('about.missionDesc')}
              </p>
            </div>
            <img
              className="rounded-lg h-64 w-full object-cover order-2 md:order-2"
              src="/img/NotreMission.png"
              alt="Notre mission"
            />

            {/* Section Qui sommes-nous */}
            <img
              className="rounded-lg h-64 w-full object-cover order-4 md:order-3"
              src="/img/iotmeteo.jpg"
              alt="IoT et météo"
            />
            <div className="order-3 md:order-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">
                {t('about.whoTitle')}
              </h1>
              <p className="text-gray-700 leading-relaxed">
                {t('about.whoDesc')}
              </p>
            </div>

            {/* Section Notre Vision */}
            <div className="order-5 md:order-5">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">
                {t('about.visionTitle')}
              </h1>
              <p className="text-gray-700 leading-relaxed">
                {t('about.visionDesc')}
              </p>
            </div>
            <img
              className="rounded-lg h-64 w-full object-cover order-6 md:order-6"
              src="/img/surveillancemeteo.webp"
              alt="Surveillance météo"
            />
          </div>

          {/* Section Objectifs */}
          <div className="text-center col-span-2 order-7">
            <h1 className="text-2xl font-bold text-gray-900 mb-10 mt-20">
              {t('about.objectivesTitle')}
            </h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {/* Objectif 1 */}
              <div className="relative group w-full h-80 mb-7">
                <img
                  src="/img/surveillancetempsreel.jpg"
                  alt="Surveillance en temps réel"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl flex items-center justify-center">
                  <p className="text-white text-lg font-bold px-4">
                    {t('about.obj1Desc')}
                  </p>
                </div>
                <h1 className="text-xl font-bold mt-4 ">
                  {t('about.obj1Title')}
                </h1>
              </div>

              {/* Objectif 2 */}
              <div className="relative group w-full h-80 mb-7">
                <img
                  src="/img/precisionfiable.jpg"
                  alt="Précision fiable"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl flex items-center justify-center">
                  <p className="text-white text-lg font-bold px-4">
                    {t('about.obj2Desc')}
                  </p>
                </div>
                <h1 className="text-xl font-bold mt-4 mb-6">{t('about.obj2Title')}</h1>
              </div>

              {/* Objectif 3 */}
              <div className="relative group w-full h-80 mb-7 border-2 rounded-xl">
                <img
                  src="/img/gestioniot.png"
                  alt="Gestion IoT"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl flex items-center justify-center">
                  <p className="text-white text-lg font-bold px-4">
                    {t('about.obj3Desc')}
                  </p>
                </div>
                <h1 className="text-xl font-bold mt-4 mb-6">
                  {t('about.obj3Title')}
                </h1>
              </div>

              {/* Objectif 4 */}
              <div className="relative group w-full h-80 mb-7">
                <img
                  src="/img/fr-alert.webp"
                  alt="Réponse rapide"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl flex items-center justify-center">
                  <p className="text-white text-lg font-bold px-4">
                    {t('about.obj4Desc')}
                  </p>
                </div>
                <h1 className="text-xl font-bold mt-4 mb-6">
                  {t('about.obj4Title')}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
