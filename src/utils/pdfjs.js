// PDF.js, loaded on demand by PdfLightbox (dynamic import keeps it out of the
// main bundle). The worker is served as its own file.
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default pdfjs;
