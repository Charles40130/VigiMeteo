import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar.jsx";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../config";
import AddObject from "../Gestion/AddObject.jsx";
import FormNewObject from "../../components/FormNewObject.jsx";

function AdminObjet() {
  const { t } = useTranslation();
  const [categories, setCategories] = useState();
  const [newCategory, setNewCategory] = useState("");
  const [objects, setObjects] = useState([]);
  const [deleteRequests, setDeleteRequests] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/objets`).then((response) => {
      setObjects(response.data);
    });
  }, []);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/getDemandeSuppression`)
      .then((response) => {
        setDeleteRequests(response.data);
      })
      .catch((error) => {
        console.error(
          "Erreur lors de la récupération des requêtes de suppression :",
          error
        );
      });
  }, []);

  const handleAddCategory = () => {
    const trimmed = newCategory.trim();
    if (trimmed !== "" && !categories.includes(trimmed)) {
      axios
        .post(`${API_BASE_URL}/addCategories`, { name: trimmed })
        .then((response) => {
          console.log("Catégorie ajoutée :", response.data);
          setCategories([...categories, trimmed]);
          setNewCategory("");
          window.location.reload();
        })
        .catch((error) => {
          console.error("Erreur lors de l'ajout de la catégorie :", error);
        });
    }
  };
  const handleDeleteCategory = (categoryToDelete) => {
    const confirmation = window.confirm(
      t('admin.adminObjet.confirmCatDelete').replace('{cat}', categoryToDelete)
    );

    if (confirmation) {
      setCategories(categories.filter((cat) => cat !== categoryToDelete));
      axios
        .post(`${API_BASE_URL}/deleteCategories`, { name: categoryToDelete })
        .then((response) => {
          console.log("Catégorie supprimée :", response.data);
          window.location.reload();
        })
        .catch((error) => {
          console.error(
            "Erreur lors de la suppression de la catégorie :",
            error
          );
        });
    } else {
      console.log("Suppression annulée.");
    }
  };

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/getCategories`)
      .then((response) => {
        if (response.data.length === 0) {
          console.warn("Aucune catégorie disponible.");
        } else {
          setCategories(response.data);
        }
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des catégories :", error);
      });
  }, []);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [proprietaire, setProprietaire] = useState("");
  const [status, setStatus] = useState("active");
  const [verif, setVerif] = useState(false);
  const [enregistre, setEnregistre] = useState(false);
  const [messRequete, setMessRequete] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (verif) {
      const newObj = {
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
        type: type.trim(),
        location: location.trim(),
        proprietaire: proprietaire.trim(),
        status: status,
      };
      setObjects([...objects, newObj]);
      setMessRequete(t('admin.adminObjet.successRecord'));
      setEnregistre(true);
      setVerif(false);
      resetForm();
      window.location.reload();
    } else {
      setVerif(true);
    }
  };
  const handleReject =(id) => {
    axios
      .post(`${API_BASE_URL}/reject`, {
        id,
      })
      .then((response) => {
        setMessRequete(t('admin.adminObjet.successReqDelete'));
        console.log("La demande à été supprimée :", response.data);
        window.location.reload();
      })
      .catch((error) => {
        setMessRequete(
          t('admin.adminObjet.errorReqDelete')
        );
        console.error("Erreur lors de la suppression de la demande :", error);
      });
  }

  const handleDeleteObject = (id) => {
    axios
      .post(`${API_BASE_URL}/deleteObject`, {
        id,
      })
      .then((response) => {
        alert(t('admin.adminObjet.successObjDelete'));
        console.log("Votre objet à été supprimé :", response.data);
        window.location.reload();
      })
      .catch((error) => {
        alert(
          t('admin.adminObjet.errorObjDelete')
        );
        console.error("Erreur lors de la suppression de l'objet :", error);
      });
  };

  const [sortCriteria, setSortCriteria] = useState("");

  const sortedObjects = [...objects].sort((a, b) => {
    if (!sortCriteria) return 0;
    let fieldA = a[sortCriteria] || "";
    let fieldB = b[sortCriteria] || "";
    return fieldA.localeCompare(fieldB);
  });

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 overflow-auto scrollbar-hide">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">
            {t('admin.adminObjet.title')}
          </h1>

          <section className="bg-white p-6 rounded-xl shadow-md mb-12">
            <h2 className="text-2xl font-semibold mb-4">
              {t('admin.adminObjet.catsTitle')}
            </h2>
            <div className="flex items-center mb-4">
              <input
                type="text"
                placeholder={t('admin.adminObjet.newCatPlaceholder')}
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg p-2 mr-4"
              />
              <button
                onClick={handleAddCategory}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
              >
                {t('admin.adminObjet.addBtn')}
              </button>
            </div>
            <ul>
              {categories &&
                categories.map((cat, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center border-b border-gray-200 py-2"
                  >
                    <span>{cat}</span>
                    <button
                      onClick={() => handleDeleteCategory(cat)}
                      className="text-red-600 hover:underline"
                    >
                      {t('admin.adminObjet.deleteBtn')}
                    </button>
                  </li>
                ))}
            </ul>
          </section>
          <FormNewObject isAdmin={true} />

          <section className="bg-white p-6 rounded-xl shadow-md mt-12 mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
              <h2 className="text-2xl font-semibold">
                {t('admin.adminObjet.listTitle')}
              </h2>
              <select
                value={sortCriteria}
                onChange={(e) => setSortCriteria(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 w-full md:w-auto"
              >
                <option value="">{t('admin.adminObjet.sortBy')}</option>
                <option value="proprietaire">{t('admin.adminObjet.sortOwner')}</option>
                <option value="location">{t('admin.adminObjet.sortLocation')}</option>
                <option value="type">{t('admin.adminObjet.sortType')}</option>
                <option value="status">{t('admin.adminObjet.sortStatus')}</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('admin.adminObjet.colName')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48">
                      {t('admin.adminObjet.colDesc')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('admin.adminObjet.colType')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('admin.adminObjet.colLocation')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('admin.adminObjet.colOwner')}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('admin.adminObjet.colStatus')}
                    </th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sortedObjects.map((obj) => (
                    <tr key={obj.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <a
                          href={`/objet?id=${obj.id}`}
                          className="text-indigo-600 hover:underline"
                        >
                          {obj.name}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 w-48 truncate">
                        {obj.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {obj.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {obj.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {obj.proprio_id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {obj.status}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleDeleteObject(obj.id)}
                          className="text-red-600 hover:underline"
                        >
                          {t('admin.adminObjet.deleteBtn')}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {objects.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-6 py-4 text-center text-sm text-gray-500"
                      >
                        {t('admin.adminObjet.noObjects')}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        

          
          <section className="bg-white p-6 rounded-xl shadow-md mt-12">
  <h2 className="text-2xl font-semibold mb-4">
    {t('admin.adminObjet.requestsTitle')}
  </h2>

  <div className="overflow-x-auto">
    <table className="w-full min-w-[640px] divide-y divide-gray-200">
      <thead>
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('admin.adminObjet.colObjId')}</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('admin.adminObjet.colUserId')}</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('admin.adminObjet.colReqDate')}</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('admin.user.actions')}</th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {deleteRequests.map((request) => (
          <tr key={request.id}>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.id}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm"><a className="text-indigo-600 hover:underline" href={`/objet?id=${request.object_id}`}>Objet n°{request.object_id}</a></td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.requested_by}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.request_date}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 flex gap-2">
              <button
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm"
                onClick={() => handleDeleteObject(request.object_id)}
              >
                {t('admin.adminObjet.acceptBtn')}
              </button>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                onClick={() => handleReject(request.id)}
              >
                {t('admin.adminObjet.rejectBtn')}
              </button>
            </td>
          </tr>
        ))}
        {deleteRequests.length === 0 && (
          <tr>
            <td
              colSpan="5"
              className="px-6 py-4 text-center text-sm text-gray-500"
            >
              {t('admin.adminObjet.noRequests')}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</section>

        </div>
      </div>
    </div>
  );
}

export default AdminObjet;
