import React from "react";
import { Info } from "lucide-react";
import { useAuth } from "../AuthContext";
import { useTranslation } from "react-i18next";

function InfoObject({ object,defafficherModif }) {
  const { t } = useTranslation();
  const {user} = useAuth();
  return (
    <div key={object.id} className="bg-white p-6 rounded-xl min-w-5xl">
      <div className="flex align-items gap-6 mb-6">
        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-1">
          <Info className="text-indigo-600" size={24} />
        </div>
        <h1 className="text-black text-2xl font-bold mb-1  ">{t('components.infoObject.title')}</h1>
      </div>
        <div className="mb-5">
          <p className="text-black-900 font-bold">{t('components.infoObject.description')}</p>
          <p className="text-gray-600 capitalize">{object.description}</p>
        </div>

        <div className="mb-5">
          <p className="text-black-900 font-bold">{t('components.infoObject.type')}</p>
          <p className="text-gray-600 capitalize">{object.type}</p>
        </div>

        <div className="mb-5">
          <p className="text-black-900 font-bold">{t('components.infoObject.location')}</p>
          <p className="text-gray-600">{object.location}</p>
        </div>

        <div className="mb-5">
          <p className="text-black-900 font-bold">{t('components.infoObject.status')}</p>
          <p className="text-gray-600 capitalize">{object.status}</p>
        </div>

        <div className="mb-5">
          <p className="text-black-900 font-bold">
            {t('components.infoObject.lastUpdate')}
          </p>
          <p className="text-gray-600">{object.last_update}</p>
        </div>
        {user?.role!=="user"&&(
        <div className="flex items-center gap-4 mb-1">
          <a className="text-blue-500 hover:cursor-pointer" onClick={(()=>defafficherModif(true))}>{t('components.infoObject.modify')}</a>
        </div>
        )}
    </div>
  );
}

export default InfoObject;
