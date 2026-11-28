import { ref } from "vue";

export const usePrintAgent = () => {
  const isConnected = ref(false);
  let socket: WebSocket | null = null;

  // Hubungkan ke Print Agent Lokal (Port 8181/sesuai service agent lokal PC)
  const connectPrintAgent = (port = 8181) => {
    try {
      socket = new WebSocket(`ws://localhost:${port}`);

      socket.onopen = () => {
        isConnected.value = true;
        console.log("Print Agent Connected");
      };

      socket.onclose = () => {
        isConnected.value = false;
        console.log("Print Agent Disconnected");
      };

      socket.onerror = (err) => {
        console.error("Print Agent Error:", err);
      };
    } catch (e) {
      console.error("Gagal terhubung ke Print Agent lokal:", e);
    }
  };

  // Fungsi untuk mengirim perintah Silent Print
  const sendToPrinter = (printerName: string, documentData: any) => {
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      console.warn(
        "Print Agent tidak aktif. Menggunakan fallback window.print()",
      );
      window.print();
      return;
    }

    const payload = JSON.stringify({
      printer: printerName,
      data: documentData,
    });

    socket.send(payload);
  };

  return {
    isConnected,
    connectPrintAgent,
    sendToPrinter,
  };
};
