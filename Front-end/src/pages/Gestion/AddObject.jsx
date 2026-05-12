import React, { useState } from "react";
import FormNewObject from "../../components/FormNewObject";
import { useTranslation } from "react-i18next";

function AddObject() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-5">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            {t('gestion.addObject.title')}
          </h2>
        </div>
        <FormNewObject />
      </div>
    </div>
  );
}

export default AddObject;
