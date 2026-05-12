import React, { useEffect, useState } from "react";
import { BadgePlus } from "lucide-react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { useAuth } from "../AuthContext";
import { useTranslation } from "react-i18next";

function FormNewObject({ isAdmin }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [categorie, setCategorie] = useState();
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [location, setLocalisation] = useState("");
  const [proprio_id, setProprio_id] = useState(user?.id);
  const [batterieType, setBatterieType] = useState("");
  const [status, setStatus] = useState("active");
  const [nom, setNom] = useState("");
  const [Response, setResponse] = useState(null);
  const [isActive, setActive] = useState(true);
  const [verif, setVerif] = useState(false);
  const [enregistre, setEnregistre] = useState(false);
  const [messRequete, setMessRequete] = useState("");
  function handleSubmit(event) {
    event.preventDefault();

    if (verif) {
      console.log("Envoi requete");
      axios
        .post(`${API_BASE_URL}/addObject`, {
          nom,
          description,
          type,
          location,
          status,
          batterieType,
          proprio_id,
        })
        .then((response) => {
          setMessRequete(t('components.formNewObject.successRecord'));
          setEnregistre(true);
          console.log("Ajout de l'objet réussit :", response.data);
        })
        .catch((error) => {
          setMessRequete(t('components.formNewObject.errorRecord'));
          console.error("Erreur lors de l'ajout de l'objet :", error);
        });
      setVerif(false);
      resetForm();
    } else {
      setVerif(true);
    }
  }
  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/getCategories`)
      .then((response) => {
        if (response.data.length === 0) {
          console.warn(t('components.formNewObject.noCategory'));
        } else {
          setCategorie(response.data);
        }
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des catégories :", error);
      });
  }, []);
  function resetForm() {
    setNom("");
    setStatus("active");
    setDescription("");
    setType("");
    setLocalisation("");
    setBatterieType("");
    if (isAdmin) set_id("");
    setActive(true);
  }
  function handleCancel() {
    if (verif) {
      setVerif(false);
    } else {
      resetForm();
    }
  }
  function handleStatusChange() {
    setActive((prevIsActive) => {
      const newIsActive = !prevIsActive;
      setStatus(newIsActive ? "active" : "inactive");
      return newIsActive;
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl min-w-5xl">
      <div className="flex align-items gap-9">
        {isAdmin ? (
          <h2 className="text-2xl font-semibold mb-3">
            {t('components.formNewObject.addTitle')}
          </h2>
        ) : (
          <>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <BadgePlus className="text-indigo-600" size={24} />
            </div>
            <h1 className="text-black text-2xl font-bold mb-1">
              {!verif
                ? t('components.formNewObject.enterData')
                : t('components.formNewObject.confirmData')}
            </h1>
          </>
        )}
      </div>
      <div className="mb-5">
        <label
          htmlFor="nom"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {t('components.formNewObject.name')}
        </label>
        <input
          id="nom"
          className="text-gray-600 border rounded-lg p-2 w-full"
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
          disabled={verif}
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="description"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {t('components.formNewObject.description')}
        </label>
        <input
          id="description"
          className="text-gray-600 border rounded-lg p-2 w-full"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          disabled={verif}
        />
      </div>

      <div className="mb-5">
        <label
          htmlFor="type"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {t('components.formNewObject.type')}
        </label>
        <select
          id="type"
          className="text-gray-600 border rounded-lg p-2 w-full"
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          disabled={verif}
        >
          <option value="">{t('components.formNewObject.selectType')}</option>
          {categorie&&categorie.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-5">
        <label
          htmlFor="location"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {t('components.formNewObject.location')}
        </label>
        <input
          id="location"
          className="text-gray-600 border rounded-lg p-2 w-full"
          type="text"
          value={location}
          onChange={(e) => setLocalisation(e.target.value)}
          required
          disabled={verif}
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="batterieType"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {t('components.formNewObject.batteryType')}
        </label>
        <input
          id="batterieType"
          className="text-gray-600 border rounded-lg p-2 w-full"
          type="text"
          value={batterieType}
          onChange={(e) => setBatterieType(e.target.value)}
          required
          disabled={verif}
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="proprio_id"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {t('components.formNewObject.owner')}
        </label>
        <input
          id="proprio_id"
          className="text-gray-600 border rounded-lg p-2 w-full"
          type="number"
          value={proprio_id}
          onChange={(e) => setProprio_id(e.target.value)}
          required
          disabled={verif || !isAdmin}
        />
      </div>

      <div className="mb-5">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          {t('components.formNewObject.status')}
        </label>
        <div className="inline-flex items-center gap-2">
          <label
            htmlFor="switch-component-on"
            className="text-slate-600 text-sm cursor-pointer"
          >
            {t('components.formNewObject.inactive')}
          </label>
          <div className="relative inline-block w-11 h-5">
            <input
              id="switch-component-on"
              type="checkbox"
              checked={isActive}
              onChange={handleStatusChange}
              className="peer appearance-none w-11 h-5 bg-slate-100 rounded-full checked:bg-slate-800 cursor-pointer transition-colors duration-300"
              disabled={verif}
            />
            <label
              htmlFor="switch-component-on"
              className="absolute top-0 left-0 w-5 h-5 bg-white rounded-full border border-slate-300 shadow-sm transition-transform duration-300 peer-checked:translate-x-6 peer-checked:border-slate-800 cursor-pointer"
            ></label>
          </div>
          <label
            htmlFor="switch-component-on"
            className="text-slate-600 text-sm cursor-pointer"
          >
            {t('components.formNewObject.active')}
          </label>
        </div>
      </div>

      <div className="flex flex-col mb-5 ">
        <button
          type={"submit"}
          className="text-blue-500 hover:cursor-pointer hover:underline mb-2"
        >
          {!verif ? t('components.formNewObject.confirmInfos') : t('components.formNewObject.sureBtn')}
        </button>
        <button
          type="button"
          className="text-red-500 hover:cursor-pointer hover:underline"
          onClick={handleCancel}
        >
          {!verif ? t('components.formNewObject.deleteInfos') : t('components.formNewObject.changeBtn')}
        </button>
      </div>
      <p className={enregistre ? "text-green-700" : "text-red-700"}>
        {messRequete}
      </p>
    </form>
  );
}

export default FormNewObject;
