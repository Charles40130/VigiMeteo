import React from "react";
import { Search, ArrowRight, RadioTower, Plus, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import { useAuth } from "../../AuthContext";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert";
import AlertInactive from "../../components/AlertInactive";

function ObjectManagement() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [objects, setObjects] = useState([]);
  const [nbAffObject, setnbAffObject] = useState(6);
  const [affAlert, setAffAlert] = useState(false);
  const [messageAlert, setMessageAlert] = useState("");
  const [success, setSuccess] = useState(false);

  const filteredDATA = objects.filter((node) => {
    const matchesSearchQuery =
      searchQuery === "" ||
      node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag =
      activeFilter === "" ||
      node.name.toLowerCase().includes(activeFilter.toLowerCase()) ||
      node.description.includes(activeFilter.toLowerCase()) ||
      (activeFilter === "Active" && node.status.toLowerCase() === "active") ||
      (activeFilter === "Inactive" && node.status.toLowerCase() === "inactive");
    return matchesSearchQuery && matchesTag;
  });

  useEffect(() => {
    axios.get(`${API_BASE_URL}/objets`).then((response) => {
      setObjects(response.data);
    });
  }, []);

  const handleRequestDeletion = async (objectId) => {
    console.log("Demande de suppression pour l'objet", objectId);

    try {
      // Log des données envoyées
      console.log("Envoi de la requête:", {
        object_id: objectId,
        requested_by: user.id,
      });

      const response = await axios.post(
        `${API_BASE_URL}/requestDeleteObject`,
        {
          object_id: objectId,
          requested_by: user.id,
        },
        {
          headers: {
            "Content-Type": "application/json", // Pas d'Authorization
          },
        }
      );

      console.log("Réponse du serveur:", response.data);
      setMessageAlert(t('gestion.objectManagement.successDeleteReq'));
      setAffAlert(true);
      setSuccess(false);
    } catch (error) {
      console.error(
        "Erreur lors de la requête :",
        error.response?.data || error.message
      );
      setMessageAlert(t('gestion.objectManagement.errorDeleteReq'));
      setAffAlert(true);
      setSuccess(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {success ? (
          <AlertInactive
            affAlert={affAlert}
            setAffAlert={setAffAlert}
            message={messageAlert}
          /> 
        ): <Alert
        affAlert={affAlert}
            setAffAlert={setAffAlert}
            message={messageAlert}/>
      }

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {user?.role !== "user" ? t('gestion.objectManagement.titleAdmin') : t('gestion.objectManagement.titleUser')} {" "}
            {t('gestion.objectManagement.titleSuffix')} <b>{t('gestion.objectManagement.titleObjects')}</b>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={24}
            />
            <input
              type="text"
              placeholder={t('gestion.objectManagement.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filtres responsifs - utilisation de flex-wrap et responsive spacing */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            <button
              onClick={() => setActiveFilter("")}
              className={`px-4 py-2 rounded-lg mb-2 ${
                activeFilter === ""
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {t('gestion.objectManagement.filterAll')}
            </button>
            <button
              onClick={() => setActiveFilter("Station")}
              className={`px-4 py-2 rounded-lg mb-2 ${
                activeFilter === "Station"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {t('gestion.objectManagement.filterStation')}
            </button>
            <button
              onClick={() => setActiveFilter("Capteur")}
              className={`px-4 py-2 rounded-lg mb-2 ${
                activeFilter === "Capteur"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {t('gestion.objectManagement.filterSensor')}
            </button>
            <button
              onClick={() => setActiveFilter("Active")}
              className={`px-4 py-2 rounded-lg mb-2 ${
                activeFilter === "Active"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {t('gestion.objectManagement.filterActive')}
            </button>
            <button
              onClick={() => setActiveFilter("Inactive")}
              className={`px-4 py-2 rounded-lg mb-2 ${
                activeFilter === "Inactive"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {t('gestion.objectManagement.filterInactive')}
            </button>
          </div>
        </div>
        {/* Grille responsive pour les objets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredDATA.length === 0 ? (
            <p className="text-center col-span-full">{t('gestion.objectManagement.noObjects')}</p>
          ) : (
            filteredDATA.slice(0, nbAffObject).map((object) => (
              <div
                key={object.id}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                {object.status === "active" ? (
                  <div className="relative w-full">
                    <span className="absolute right-0 flex size-3">
                      <span className="absolute inline-flex h-full w-full rounded-full animate-ping bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex size-3 rounded-full bg-green-500"></span>
                    </span>
                  </div>
                ) : (
                  <div className="relative w-full">
                    <span className="absolute right-0 flex size-3">
                      <span className="relative inline-flex size-3 rounded-full bg-red-600"></span>
                    </span>
                  </div>
                )}

                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <RadioTower className="text-indigo-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{object.name}</h3>
                <p className="text-gray-600 mb-4">{object.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <a
                    href={`/objet?id=${object.id}`}
                    className="flex items-center text-indigo-600 hover:text-indigo-700"
                  >
                    {t('gestion.objectManagement.moreInfo')} <ArrowRight size={16} className="ml-2" />
                  </a>
                  {user?.role !== "user" && (
                    <button
                      onClick={() => handleRequestDeletion(object.id)}
                      className="text-red-500 hover:text-red-700"
                      title={t('gestion.objectManagement.deleteItem')}
                    >
                      <Trash size={20} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
        {nbAffObject < filteredDATA.length && (
          <div className="flex items-center flex-col mt-6">
            <button
              onClick={() => {
                setnbAffObject((prev) => prev + 6);
              }}
              className="hover:bg-indigo-50 p-2 rounded-full transition-colors"
            >
              <Plus size={40} className="text-indigo-600" />
            </button>
            <label className="text-indigo-600 font-medium">{t('gestion.objectManagement.seeMore')}</label>
          </div>
        )}
      </div>
    </div>
  );
}

export default ObjectManagement;
