import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar.jsx";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../config.js";
import axios from "axios";

const thTd = "p-2 border border-gray-300 text-left";
const th = `${thTd} bg-gray-100`;

function User() {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);

  const [name, setname] = useState("");
  const [surname, setSurname] = useState("");
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("Homme");

  const [pointsInput, setPointsInput] = useState({});

  const handleAddUser = (e) => {
    e.preventDefault();
    axios
      .post(`${API_BASE_URL}/signup`, {
        name,
        surname,
        pseudo,
        email,
        password,
        confirmPassword:password,
        gender,
      })
      .then((response) => {
        logAction(name, "Utilisateur ajouté");
        alert(t('admin.user.successAdd'));
        window.location.reload();
      })
      .catch((error) => {
        alert(t('admin.user.errorAdd'));
      });
  };

  useEffect(() => {
    axios.get(`${API_BASE_URL}/users`).then((response) => {
      setUsers(response.data);
    });
  }, []);

  const handleDeleteUser = (userId) => {
    const user = users.find((u) => u.id === userId);

    if (user) {
      const confirmation = window.confirm(
        t('admin.user.confirmDelete').replace('{name}', user.name)
      );
      if (confirmation) {
        axios
          .post(`${API_BASE_URL}/deleteUser`, {
            id: userId,
          })
          .then((response) => {
            alert(t('admin.user.successDelete'));
            console.log("L'utilisateur a été supprimé :", response.data);
            window.location.reload();
          })
          .catch((error) => {
            console.error(
              "Erreur lors de la suppression de l'utilisateur :",
              error
            );
          });

        logAction(user.name, "Utilisateur supprimé");

        setUsers(users.filter((u) => u.id !== userId));
      } else {
        console.log("Suppression annulée");
      }
    }
  };

  const handleChangeAccessLevel = (userId, newLevel) => {
    setUsers(
      users.map((user) => {
        if (user.id === userId && newLevel !== user.role) {
          const oldLevel = user.role;
          user.role = newLevel;
          if (user.role === "user") {
            user.points = 0;
          } else if (user.role === "complexe") {
            user.points = 100;
          } else if (user.role === "admin") {
            user.points = 200;
          }
          axios
            .post(`${API_BASE_URL}/setUserPoints`, {
              id: user.id,
              points: user.points,
            })
            .then((response) => {
              alert(t('admin.user.successLevel'));
              console.log("Changement de niveau réussit :", response.data);
            })
            .catch((error) => {
              alert(t('admin.user.errorLevel'));
              console.error("Erreur lors du changement de niveau :", error);
            });
          logAction(
            user.name,
            `Niveau d'accès changé de ${oldLevel} à ${newLevel}`
          );
        }
        return user;
      })
    );
  };

  const handleAdjustPoints = (userId) => {
    const pointsToAdd = parseInt(pointsInput[userId]) || 0;
    setUsers(
      users.map((user) => {
        if (user.id === userId) {
          user.points = pointsToAdd;
          axios
            .post(`${API_BASE_URL}/setUserPoints`, {
              id: user.id,
              points: user.points,
            })
            .then((response) => {
              alert(t('admin.user.successPoints'));
              console.log("Ajout des points réussi :", response.data);
            })
            .catch((error) => {
              alert(t('admin.user.errorPoints'));
              console.error("Erreur lors de l'ajout des points :", error);
            });
          logAction(user.name, `Points ajustés à ${pointsToAdd}`);
        }
        return user;
      })
    );
    setPointsInput({ ...pointsInput, [userId]: "" });
  };

  const logAction = (name, action) => {
    const timestamp = new Date().toLocaleString();
    setLogs([...logs, { id: Date.now(), name, action, timestamp }]);
  };

  const downloadLogs = () => {
    const logText = logs
      .map((log) => `${log.timestamp} - ${log.name} - ${log.action}`)
      .join("\n");
    const blob = new Blob([logText], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "logs.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-grow overflow-x-auto p-5">
        <section className="mt-5">
          <h1 className="text-2xl font-bold text-gray-900 mb-5">
            {t('admin.user.title')}
          </h1>
          <h2 className="text-xl font-bold text-gray-600 mb-2">{t('admin.user.subtitle')}</h2>

          <form className="grid gap-4 mb-5" onSubmit={handleAddUser}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="lg:col-span-1">
                <input
                  className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-300 focus:border-blue-500 focus:outline-none"
                  type="text"
                  placeholder={t('admin.user.lastName')}
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                  required
                />
              </div>
              <div className="lg:col-span-1">
                <input
                  className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-300 focus:border-blue-500 focus:outline-none"
                  type="text"
                  placeholder={t('admin.user.firstName')}
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  required
                />
              </div>
              <div className="lg:col-span-1">
                <input
                  className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-300 focus:border-blue-500 focus:outline-none"
                  type="text"
                  placeholder={t('admin.user.pseudo')}
                  value={pseudo}
                  onChange={(e) => setPseudo(e.target.value)}
                  required
                />
              </div>
              <div className="lg:col-span-1">
                <input
                  className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-300 focus:border-blue-500 focus:outline-none"
                  type="email"
                  placeholder={t('admin.user.email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="lg:col-span-1">
                <input
                  className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-300 focus:border-blue-500 focus:outline-none"
                  type="password"
                  placeholder={t('admin.user.password')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="lg:col-span-1">
                <select
                  className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-300 focus:border-blue-500 focus:outline-none"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="Homme">{t('admin.user.genderMale')}</option>
                  <option value="Femme">{t('admin.user.genderFemale')}</option>
                  <option value="Autre">{t('admin.user.genderOther')}</option>
                </select>
              </div>
            </div>
            <div className="mt-2">
              <button
                className="w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium border-none rounded-md transition-colors"
                type="submit"
              >
                {t('admin.user.addUserBtn')}
              </button>
            </div>
          </form>
          
        </section>
          {/*Tableau utilisateur*/}
          <div className="w-full overflow-x-auto">
          <h2 className="text-xl font-bold text-gray-600 mb-2">{t('admin.user.manageTitle')}</h2>
            <table className="w-full table-auto border border-collapse">
              <thead>
                <tr>
                  <th className={th}>{t('admin.user.lastName')}</th>
                  <th className={th}>{t('admin.user.firstName')}</th>
                  <th className={th}>{t('admin.user.pseudo')}</th>
                  <th className={th}>{t('admin.user.email')}</th>
                  <th className={th}>{t('admin.user.gender')}</th>
                  <th className={th}>{t('admin.user.accessLevel')}</th>
                  <th className={th}>{t('admin.user.points')}</th>
                  <th className={th}>{t('admin.user.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className={thTd}>{user.name}</td>
                    <td className={thTd}>{user.surname}</td>
                    <td className={thTd}>{user.pseudo}</td>
                    <td className={thTd}>{user.email}</td>
                    <td className={thTd}>{user.gender}</td>
                    <td className={thTd}>
                      <select
                        value={user.role}
                        onChange={(e) =>
                          handleChangeAccessLevel(user.id, e.target.value)
                        }
                        className="p-2 rounded-md"
                      >
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                        <option value="complexe">Complexe</option>
                      </select>
                    </td>
                    <td className={thTd}>
                      <input
                        className="border p-1 w-20 rounded-md"
                        type="number"
                        min="0"
                        value={pointsInput[user.id] || user.points}
                        onChange={(e) =>
                          setPointsInput({
                            ...pointsInput,
                            [user.id]: e.target.value,
                          })
                        }
                      />
                      <button
                        className="ml-2 p-2 bg-green-600 text-white border-none rounded-md"
                        onClick={() => handleAdjustPoints(user.id)}
                      >
                        {t('admin.user.changeBtn')}
                      </button>
                    </td>
                    <td className={thTd}>
                      <button
                        className="p-2 bg-red-600 text-white border-none rounded-md"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        {t('admin.user.deleteBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        <section className="user-logs mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            {t('admin.user.logsTitle')}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className={th}>{t('admin.user.lastName')}</th>
                  <th className={th}>{t('admin.user.action')}</th>
                  <th className={th}>{t('admin.user.timestamp')}</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className={thTd}>{log.name}</td>
                    <td className={thTd}>{log.action}</td>
                    <td className={thTd}>{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={downloadLogs}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            {t('admin.user.downloadLogs')}
          </button>
        </section>
      </main>
    </div>
  );
}

export default User;
