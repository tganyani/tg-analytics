import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <iframe
        src="https://dbc-d1ff47f1-0e50.cloud.databricks.com/embed/dashboardsv3/01f1602b083014c6a26c5e725c2c3543?o=7474654759089353"
        width="100%"
        height="600"
        // frameborder="0"
      ></iframe>
    </div>
  );
}
