"use client";

export default function KopHeaderCV({ biodata }) {
  if (!biodata) return null;

  const { nama_mhs, email, tlp_saya } = biodata;

  return (
    <>
      <div className="kop-header">
        <img src="/images/kop2.png" className="kop-img" alt="Kop Surat" />
      </div>

      <div className="profile-header flex items-start gap-6 no-break mt-4">
        <div className="w-[100px] h-[130px] border border-gray-400 rounded-md overflow-hidden bg-white flex items-center justify-center">
          <div className="text-gray-400 text-xs">No Photo</div>
        </div>

        <div className="flex-1">
          <h1 className="text-[22px] font-bold text-gray-800 mb-2">
            {nama_mhs || "-"}
          </h1>

          <div className="space-y-1 text-[13px] text-gray-700">
            {email && <p>Email: {email}</p>}
            {tlp_saya && <p>Telp: {tlp_saya}</p>}
          </div>
        </div>
      </div>
    </>
  );
}
