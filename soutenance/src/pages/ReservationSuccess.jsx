
// export default function ReservationSuccess() {
//   const handleDownloadReceipt = () => {
//     const doc = new jsPDF();
//     doc.setFontSize(18);
//     doc.text('Reçu de réservation', 20, 20);
//     doc.setFontSize(12);
//     doc.text('Merci pour votre réservation !', 20, 35);
//     doc.text('Votre réservation a été enregistrée avec succès.', 20, 45);
//     doc.text('Date : ' + new Date().toLocaleDateString(), 20, 55);
//     doc.text('Nom du site : Tourisme Local', 20, 65);
// //     doc.save('recu_reservation.pdf');
// //   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-green-50">
//       <div className="bg-white p-8 rounded shadow-lg text-center">
//         <h1 className="text-3xl font-bold text-green-700 mb-4">Réservation réussie !</h1>
//         <p className="text-lg text-gray-700 mb-6">Votre réservation a été enregistrée avec succès. Nous vous remercions pour votre confiance.</p>
//         <button
//           onClick={handleDownloadReceipt}
//           className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors font-semibold mb-4"
//         >
//           Télécharger le reçu
//         </button>
//         <br />
//         <Link to="/" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition-colors font-semibold">
//           Retour à l'accueil
//         </Link>
//       </div>
//     </div>
//   );
// }
import React from 'react';
import jsPDF from 'jspdf';
import { Link } from 'react-router-dom';
import paiementBg from '../assets/paiement.jpg';

export default function ReservationSuccess() {
  const handleDownloadReceipt = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Reçu de réservation', 20, 20);
    doc.setFontSize(12);
    doc.text('Merci pour votre réservation !', 20, 35);
    doc.text('Votre réservation a été enregistrée avec succès.', 20, 45);
    doc.text('Date : ' + new Date().toLocaleDateString(), 20, 55);
    doc.text('Nom du site : Tourisme Local', 20, 65);
    doc.save('recu_reservation.pdf');
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{
        backgroundImage: `url(${paiementBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-white bg-opacity-80 p-8 rounded shadow-lg text-center max-w-lg w-full">
        <h1 className="text-3xl font-bold text-green-700 mb-4">Réservation réussie !</h1>
        <p className="text-lg text-gray-700 mb-6">Votre réservation a été enregistrée avec succès. Nous vous remercions pour votre confiance.</p>
        <button
          onClick={handleDownloadReceipt}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors font-semibold mb-4"
        >
          Télécharger le reçu
        </button>
        <br />
        <Link to="/" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition-colors font-semibold">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
