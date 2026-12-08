// English interface text and release notes. Add new visible strings here.
const I_PHILO_PDF_BRAND = '<span class="release-brand-trigger"><span class="release-brand-gradient" tabindex="0">I Philo PDF</span><span class="release-brand-links" aria-label="I Philo PDF links"><a class="release-link-preview" data-preview-url="https://shop.farose.studio/products/i-philo-u" href="https://shop.farose.studio/products/i-philo-u" target="_blank" rel="noopener noreferrer">I Philo U<span class="release-link-preview-card" aria-hidden="true"><span class="release-link-preview-fallback"><strong>I Philo U</strong><small>shop.farose.studio</small></span><img class="release-link-preview-image" width="200" height="125" alt="" referrerpolicy="no-referrer" decoding="async"></span></a><a class="release-link-preview" data-preview-url="https://www.ilovepdf.com/" href="https://www.ilovepdf.com/" target="_blank" rel="noopener noreferrer">iLovePDF<span class="release-link-preview-card" aria-hidden="true"><span class="release-link-preview-fallback"><strong>iLovePDF</strong><small>www.ilovepdf.com</small></span><img class="release-link-preview-image" width="200" height="125" alt="" referrerpolicy="no-referrer" decoding="async"></span></a></span></span>';
const en = {
  'nav.main':'Main navigation','nav.tools':'Tools','nav.updates':"Release Notes",'nav.about':'About Us','nav.themeToLight':'Switch to light mode','nav.themeToDark':'Switch to dark mode',
  'a11y.progressCreator':'Notebook creation progress','a11y.progressFiles':'File processing progress','a11y.progressImport':'Page import progress','a11y.progressExport':'Export progress','a11y.progressPdf':'PDF conversion progress','a11y.progressImages':'Image extraction progress',
  'creator.imageList':'Images to include in the notebook',
  'jpg.addNotebook':'Add .notebook',
  'library.categoryNotebook':'SMART NOTEBOOK','library.categoryImages':'IMAGE','library.categoryArchive':'ARCHIVE TOOLS','library.categoryPdf':'I PHILO PDF',
  'toolPicker.search':'Search tools','toolPicker.searchLabel':'Search and switch tools','toolPicker.searchPlaceholder':'Search by name, category, or task…','toolPicker.hintNavigate':'to navigate','toolPicker.hintSelect':'to select','toolPicker.hintClose':'to close','toolPicker.noResults':'No tools match that search.','toolPicker.nextTool':'Next tool','toolPicker.howToUse':'How to use','toolPicker.installExtension':'Install extension','toolPicker.updateExtension':'Update extension',
  'tool.creator.short':'File Creator','tool.topdf.short':'Convert to PDF','tool.pdfToJpg.short':'Convert to JPG','tool.pdfQrDetector.short':'QR Detector','tool.jpgMaker.short':'Convert to JPG','tool.pagelock.short':'Page Locker','tool.resizer.short':'Image Resizer',
  'tool.timestampMaker.short':'Timestamp Maker','tool.timestampMaker':'LearnCraft : Timestamp Maker','tool.timestampMaker.desc':'Fill timestamp with ease',
  'tool.creator':'SMART Notebook : File Creator','tool.topdf':'SMART Notebook : Convert to PDF','tool.pdfToJpg':'I PHILO PDF : Convert to JPG','tool.pdfQrDetector':'I PHILO PDF : QR Detector','tool.jpgMaker':'SMART Notebook : Convert to JPG','tool.pagelock':'SMART Notebook : Page Locker','tool.resizer':'Image Resizer',
  'resizer.imageSettings':'Image Settings','resizer.outputLocation':'Output Location','resizer.chooseFolder':'Choose Folder','resizer.browseImages':'Browse Images','resizer.filesProgress':(done,total)=>`${done} of ${total} images processed`,'resizer.dropImages':'Drop images here','resizer.dropHint':'Drag images into this area or browse your computer.',
  'app.transition':'This tool is being ported and will arrive in the next update.',
  'landing.title':'Your files stay on your device.','landing.sub':'Choose a tool to get started.','landing.categoryMoreTools':'MORE TOOLS',
  'device.desktopOnlyEyebrow':'A quick note before you continue',
  'device.desktopOnlyTitle':'This tool needs a computer',
  'device.desktopOnlyDescription':'Canvas Extractor, Timestamp Maker, and Ultimate Go Live need a computer or laptop to work reliably with LearnCraft tabs.',
  'device.desktopOnlyOtherTools':'Please open this page on a computer or laptop to use this tool. Other tools are still available on this device.',
  'device.desktopOnlyBack':'Back to all tools',
  'updates.title':"Release Notes",'updates.sub':'Application updates & release notes','updates.latest':'LATEST','updates.transition':'Desktop app to web app','updates.desktop':'Desktop App','updates.web':'Web App','updates.browser':'IN YOUR BROWSER',
  'guide.title':'Quick Guide',
  'guide.close':'Close quick guide',
  'guide.openShortcut':'Press G to open the quick guide',
  'guide.sub':'How to use',
  'guide.more':'Detailed Guide & Tips',
  'guide.shortcut':'Press I to toggle the detailed guide',

  'guide.creator.step1.title':'Add Images',
  'guide.creator.step1.desc':'Drop images, folder, or paste (Ctrl+V)',
  'guide.creator.step2.title':'Arrange Order',
  'guide.creator.step2.desc':'Drag rows or use Top / Bottom to sort',
  'guide.creator.step3.title':'Preview & Inspect',
  'guide.creator.step3.desc':'Click to preview, zoom, or pan',
  'guide.creator.step4.title':'Export Notebook',
  'guide.creator.step4.desc':'Save as .notebook file',
  'guide.creator.details':'Supported Formats\n• PNG, JPG/JPEG, GIF, and BMP are supported.\n• Images are automatically sorted naturally by name (e.g. page2 before page10).\n\nPage Setup\n• Each image becomes one page in the .notebook file.\n• Generated page images are locked by default.\n\nFullscreen View\n• Click the expand icon (or Alt+click) to inspect fullscreen.\n• Scroll or click +/- to zoom, drag to pan.',

  'guide.topdf.step1.title':'Configure Quality',
  'guide.topdf.step1.desc':'Choose the JPEG quality',
  'guide.topdf.step2.title':'Import Files',
  'guide.topdf.step2.desc':'Drop .notebook files, folder, or browse',
  'guide.topdf.step3.title':'Auto Convert',
  'guide.topdf.step3.desc':'Each file converts to PDF with same name',
  'guide.topdf.details':'Save Destination\n• Saved beside source files when write permission is granted.\n• If a PDF already exists, you will be prompted before overwriting.\n• If direct saving is unsupported, files download via browser.\n\nSettings\n• Pages keep their original size (no downscaling).\n• JPEG quality balances file size vs. visual smoothness (100% = best).',

  'guide.pdfToJpg.step1.title':'Add PDF Files',
  'guide.pdfToJpg.step1.desc':'Drop PDFs here or click to browse',
  'guide.pdfToJpg.step2.title':'Set Output DPI',
  'guide.pdfToJpg.step2.desc':'Choose the resolution for exported JPGs',
  'guide.pdfToJpg.step3.title':'Download JPG Pages',
  'guide.pdfToJpg.step3.desc':'Pages are bundled into one ZIP download',
  'guide.pdfToJpg.details':'Convert to JPG\n• Add one or more PDF files, select pages, then export selected pages or all pages as JPG in a ZIP.\n• Click a PDF name to collapse or expand its pages. Use the view toggle for medium page icons.\n• Choose an output DPI (300 DPI by default); JPEG quality is fixed at 100%.\n• Select a page to preview it. Use the zoom controls or scroll to zoom, then drag to pan; use fullscreen for a larger view.\n\nExtract embedded images\n• Switch modes, add one PDF, then download its embedded images as PNG files in a ZIP.\n• Both modes run locally in your browser; files are not uploaded.',
  'guide.pdfQrDetector.step1.title':'Add a PDF',
  'guide.pdfQrDetector.step1.desc':'Drop one PDF here, or choose it from your device',
  'guide.pdfQrDetector.step2.title':'Wait for the Scan',
  'guide.pdfQrDetector.step2.desc':'Every image in the PDF is checked on your device',
  'guide.pdfQrDetector.step3.title':'Review and Open',
  'guide.pdfQrDetector.step3.desc':'See each code’s content and pages, and open links in a new tab',
  'guide.pdfQrDetector.details':'• Add one PDF. The tool checks every image inside it for QR codes.\n• Identical QR codes are listed once, with every page they appear on.\n• Select a link to open it in a new tab. Codes that aren’t web links appear as plain text.\n• Switch between “By QR code” and “By page” to organize the results.\n• Your PDF is processed in this browser and is never uploaded.\n• Not detected: QR codes drawn as vector shapes, and codes made from several images.',

  'guide.jpgMaker.step1.title':'Add Notebook Files',
  'guide.jpgMaker.step1.desc':'Browse, drag & drop, or paste .notebook files',
  'guide.jpgMaker.step2.title':'Preview & Select Pages',
  'guide.jpgMaker.step2.desc':'All pages start unchecked; choose any pages to export',
  'guide.jpgMaker.step3.title':'Export JPGs',
  'guide.jpgMaker.step3.desc':'Export selected pages or all pages at your chosen quality',
  'guide.jpgMaker.details':'Input\n• Browse for .notebook files, drag files onto the drop area, or paste files while this tool is focused.\n• Add more than one notebook to preview pages from each file. Use its trash icon to remove one.\n\nPage Navigation\n• Click a page to preview it.\n• Ctrl+click a page to select or deselect it.\n• Shift+click a checkbox to select a range.\n• Use ↑ and ↓ to move between pages.\n\nExport\n• Pages are not selected by default. Choose Export Selected or Export All Pages.\n• JPEG quality defaults to 100%; choose 70%, 80%, 85%, 90%, 95%, or 100%.\n• Each page downloads as a separate JPG. Very large pages are scaled to fit the browser canvas limit.',

  'guide.pagelock.step1.title':'Choose Mode',
  'guide.pagelock.step1.desc':'Select \'Lock\' or \'Unlock\' for pages',
  'guide.pagelock.step2.title':'Drop Files',
  'guide.pagelock.step2.desc':'Drop .notebook files, folder, or browse',
  'guide.pagelock.step3.title':'In-Place Update',
  'guide.pagelock.step3.desc':'Images on every page are updated & saved',
  'guide.pagelock.details':'Warning\n• Source files are overwritten directly. Keep a backup copy first!\n• Close each file in SMART Notebook before dropping it here.\n\nPage Notes\n• Pages without raster images (text, shapes) remain untouched.\n• Some browsers save directly to disk; others download modified copies.',

  'guide.resizer.step1.title':'Set Parameters',
  'guide.resizer.step1.desc':'Set DPI, quality, and optional Width x Height',
  'guide.resizer.step2.title':'Choose Folder',
  'guide.resizer.step2.desc':'Select output folder (or download mode)',
  'guide.resizer.step3.title':'Drop & Resize',
  'guide.resizer.step3.desc':'Drop images to batch resize & embed true DPI',
  'guide.resizer.details':'Dimensions & DPI\n• Width and Height must be set together, or both blank to keep original size.\n• Physical DPI metadata is written into PNG, JPG, and BMP headers.\n• WebP files resize dimensions but cannot store DPI tags.\n\nOutput Notes\n• Saves with \'_resized\' suffix if saving to the original folder.\n• Summary bar confirms total files processed.',

  'guide.timestampMaker.step1.title':'Open a Master Canvas',
  'guide.timestampMaker.step1.desc':'In LearnCraft, open a Master Canvas and click the pencil icon',
  'guide.timestampMaker.step2.title':'Choose the Course',
  'guide.timestampMaker.step2.desc':'Select the open course in Timestamp Maker and list its assets',
  'guide.timestampMaker.step3.title':'Enter Page & Problem Numbers',
  'guide.timestampMaker.step3.desc':'Filter by date, select assets, and enter their Page & Problem numbers',
  'guide.timestampMaker.step4.title':'Fill Timestamp Fields',
  'guide.timestampMaker.step4.desc':'Review your entries, then apply them to LearnCraft',
  'guide.timestampMaker.details':'Choosing Assets\n• Open a Master Canvas and click on pencil icon, then select List assets.\n• Use the recording-date filters to narrow the list. Only video assets without a filled timestamp can be updated.\n\nEntering Values\n• Select the assets you want to update, then fill Page and Problem numbers in the matching fields. Blank fields are left unchanged.\n• You can paste tab-separated Page and Problem values into the fields.\n\nApplying Changes\n• Choose Fill timestamp fields and confirm. Each timestamp dialog is saved as it is filled; the Master Canvas itself is not saved.\n• Review the course and save the Master Canvas in LearnCraft when finished.',

  'creator.sub':'Turn images into a SMART Notebook, one image per page','creator.drop':'Drag &amp; drop images or a folder here<br>(click to browse, or paste with Ctrl+V)','creator.browse':'Add Images','creator.top':'↑ Top','creator.bottom':'↓ Bottom','creator.remove':'Remove','creator.clear':'Clear all','creator.selectPreview':'Select an image to preview','creator.fit':'Fit','creator.zoomOut':'Zoom out','creator.zoomIn':'Zoom in','creator.viewFullscreen':'View fullscreen (Alt + click)','creator.viewAria':'Fullscreen preview','creator.viewClose':'Close fullscreen preview','creator.viewHint':'Esc or click anywhere to close','creator.viewZoom':'Zoom controls','creator.ready':'Ready — no images added','creator.imageReady':n=>`${n} image(s) ready`,'creator.save':'Save as SMART Notebook','creator.unsupportedTitle':'Unsupported files','creator.unsupported':names=>`These files were skipped:\n${names}\n\n(TIFF is not supported in the web version.)`,'creator.noImagesTitle':'No images','creator.noImages':'Add at least one image before saving.','creator.prompt':'Choose a file name. The browser will save it to your download location.','creator.progressEmbed':(i,n)=>`Embedding images... ${i}/${n}`,'creator.progressMeta':'Writing manifest and metadata...','creator.doneStatus':n=>`Done — created ${n} page(s)`,'creator.failed':'Create failed','creator.doneTitle':'SMART Notebook saved','creator.dismiss':'Dismiss','creator.done':(n,name)=>`${n} ${n===1?'page':'pages'} · ${name}`,
  'creator.advancedMode':'Advanced Mode','creator.addGroup':'Add group before selected page','creator.newGroup':'New Group','creator.groupName':'Page group name','creator.groupDefault':n=>`Group ${n}`,'creator.groupPages':n=>`${n} ${n===1?'page':'pages'}`,'creator.mergeGroup':'Merge with previous group','creator.mergeGroupNamed':name=>`Merge ${name} with the previous group`,'creator.unnamedGroup':'unnamed group','creator.pageTitle':'SMART Notebook page title','creator.editPageTitle':'Edit page title','creator.applyTitleSuggestion':'Apply suggested page title','creator.untitledPage':'Untitled',
  'nb.drop':'Drag &amp; drop .notebook files or a folder here<br>(or click to browse)','nb.folder':'Open a folder…','nb.ready':'Ready','nb.noFilesTitle':'No .notebook files','nb.noFiles':'None of the dropped files are .notebook files.','nb.error':'Error',
  'pagelock.sub':'Lock or unlock every image on every page','pagelock.mode':'Page locking mode','pagelock.lock':'Lock','pagelock.unlock':'Unlock','pagelock.warn':'The original file is overwritten as soon as it is processed. Keep a backup if you may want the original state back. Close the file in SMART Notebook first.','pagelock.locking':'Locking','pagelock.unlocking':'Unlocking','pagelock.locked':'Locked','pagelock.unlocked':'Unlocked','pagelock.processing':(verb,i,n,name)=>`${verb} ${i} / ${n}: ${name}...`,'pagelock.noPages':'No pageX.svg files were found inside this .notebook file.','pagelock.ignored':n=>`${n} non-.notebook file(s) skipped`,'pagelock.fallback':n=>`${n} file(s) were downloaded because direct saving was unavailable`,'pagelock.doneStatus':(verb,n,note)=>`Done. ${verb} ${n} file(s).${note}`,'pagelock.errorStatus':(n,note)=>`Done with ${n} error(s).${note}`,'pagelock.finished':'Finished with errors','pagelock.done':'Done','pagelock.success':(verb,n,note)=>`${verb} ${n} / ${n} file(s) successfully.${note}`,'pagelock.failure':(verb,ok,n,note,problems)=>`${verb} ${ok} / ${n} file(s) successfully.${note}\n\nFailed:\n${problems}`,
  'jpg.previewEmpty':'Select a page on the left to preview it here.','jpg.previewTitle':'Preview','jpg.emptyList':'Drop .notebook files here, or click this panel to browse.','jpg.selectAll':'Select all','jpg.clearSelection':'Clear selection','jpg.selectThis':'Select this page','jpg.unselectThis':'Unselect this page','jpg.exportSelectedCount':n=>`Export selected (${n})`,'jpg.filePages':n=>`${n} page(s)`,'jpg.removeThisFile':'Remove this file','jpg.details':'Details','jpg.mediumIcons':'Medium icons','jpg.switchToDetails':'Switch to Details','jpg.switchToMediumIcons':'Switch to Medium icons','jpg.removed':name=>`Removed ${name}.`,'jpg.rowSelected':'Selected for export','jpg.rowNotSelected':'Not selected','jpg.sub':'Preview every page in your SMART Notebook and export selected pages as JPG','jpg.quality':'JPEG quality','jpg.browse':'Browse PDF','jpg.removeAllFiles':'Clear all files','jpg.exportSelected':'Export Selected','jpg.exportAll':'Export All Pages','jpg.pages':'Notebook pages','jpg.noPages':'No pages loaded','jpg.ready':'Ready — add one or more .notebook files','jpg.pageCount':n=>`${n} page(s) loaded`,'jpg.pageLabel':n=>`Page ${n}`,'jpg.selectPage':(name,n)=>`Select ${name}, page ${n}`,'jpg.unsupportedTitle':'Unsupported files','jpg.unsupported':names=>`These files are not .notebook files and were skipped:\n${names}`,'jpg.loading':(i,n,name)=>`Loading ${i} / ${n}: ${name}...`,'jpg.loadErrors':n=>`Loaded with ${n} file error(s).`,'jpg.loaded':n=>`Ready — ${n} page(s) loaded.`,'jpg.loadErrorTitle':'Could not load some files','jpg.noSelectionTitle':'No pages selected','jpg.noSelection':'Select one or more pages, or use Export All Pages.','jpg.exporting':(i,n,name,page)=>`Exporting ${i} / ${n}: ${name}, page ${page}...`,'jpg.exportErrors':(done,total)=>`Exported ${done} of ${total} page(s); some pages failed.`,'jpg.exported':n=>`Done — exported ${n} JPG(s).`,'jpg.exportErrorTitle':'Some pages could not be exported','jpg.doneTitle':'Export complete','jpg.doneMessage':(n,name)=>`Exported ${n} page(s) as JPG.\n\nDownloaded: ${name}`,'jpg.doneFiles':(n,names)=>`Exported ${n} page(s) as JPG.\n\nDownloaded as separate files:\n${names}`,
  'pdf.sub':'One PDF per .notebook file','pdf.quality':'JPEG quality','pdf.recommended':'% (recommended)','pdf.existsTitle':'PDF already exists','pdf.exists':name=>`"${name}" already exists in this folder.\nOverwrite it?`,'pdf.skip':'Skip','pdf.overwrite':'Overwrite','pdf.converting':(i,n,name)=>`Converting ${i} / ${n}: ${name}...`,'pdf.page':(i,n,name,p,pages)=>`Converting ${i} / ${n}: ${name} (page ${p}/${pages})`,'pdf.engineFail':'PDF tools failed to start','pdf.pageFail':(name,n,err)=>`${name}: ${n} page(s) couldn't be rendered and were replaced by a crossed-out blank page so page numbers stay aligned (${err})`,'pdf.skipped':n=>`${n} non-.notebook file(s) ignored`,'pdf.ignored':n=>`${n} file(s) ignored (not .notebook)`,'pdf.problemStatus':(n,note)=>`Done with ${n} problem(s).${note}`,'pdf.errorTitle':'Finished with errors','pdf.errorMsg':(converted,total,note,problems)=>`Converted ${converted} / ${total} file(s).${note}\n\nProblems:\n${problems}`,'pdf.nothingStatus':note=>`Nothing converted.${note}`,'pdf.nothingTitle':'Nothing converted','pdf.nothingMsg':note=>`No new PDFs were created.${note}`,'pdf.doneStatus':(n,note)=>`Done. Converted ${n} file(s).${note}`,'pdf.doneTitle':'Done','pdf.doneMsg':(n,note)=>`Converted ${n} file(s) to PDF.${note}`,'pdf.cached':'Just drop your .notebook files','pdf.loadError':error=>`Could not load PDF tools. Try refreshing the page.${error?' ('+error+')':''}`,
  'pdfToJpg.sub':'Preview PDF pages and export selected pages as JPG','pdfToJpg.imagesSub':'Extract embedded images from one PDF and download them as PNG files.','pdfToJpg.modes':'PDF conversion mode','pdfToJpg.pagesMode':'Convert to JPG','pdfToJpg.imagesMode':'Extract Images','pdfToJpg.pages':'PDF pages',
  'pdfQr.title':'QR Detector','pdfQr.progress':'Scan progress',
  'pdfQr.dropTitle':'Drop a PDF here','pdfQr.dropTitleAgain':'Drop another PDF to scan it','pdfQr.dropHint':'or choose a file from your device','pdfQr.browse':'Choose PDF','pdfQr.browseAgain':'Choose another PDF','pdfQr.privacy':'Scanned in your browser. Your PDF is never uploaded.',
  'pdfQr.ready':'No PDF selected yet.','pdfQr.loading':name=>`Opening ${name}…`,'pdfQr.scanning':'Scanning for QR codes…','pdfQr.checkingImages':'Checking embedded images…','pdfQr.renderingPage':(page,total)=>`Rendering page ${page} of ${total} for QR scanning`,
  'pdfQr.timingEstimating':elapsed=>`Elapsed ${elapsed}s · Estimating time left…`,'pdfQr.timingEta':(elapsed,eta)=>`Elapsed ${elapsed}s · About ${eta}s left`,'pdfQr.timingDone':elapsed=>`Finished in ${elapsed}s`,'pdfQr.timingStopped':elapsed=>`Stopped after ${elapsed}s`,
  'pdfQr.results':'Detected QR codes','pdfQr.downloadCode':index=>`Download QR code ${index}`,'pdfQr.waitingTitle':'No results yet','pdfQr.waitingHint':'QR codes found in your PDF will appear here, along with the pages they are on.','pdfQr.scanningTitle':'Looking for QR codes…','pdfQr.scanningHint':'Results will appear here when the scan finishes.',
  'pdfQr.summary':(codes,pages)=>`${codes} QR code${codes===1?'':'s'} on ${pages} page${pages===1?'':'s'}`,'pdfQr.dedupNote':'Identical QR codes are listed once.','pdfQr.viewBy':'Group results','pdfQr.viewQr':'By QR code','pdfQr.viewPage':'By page',
  'pdfQr.pageHeading':page=>`Page ${page}`,'pdfQr.openPage':page=>`Open PDF on page ${page} (opens in a new tab)`,'pdfQr.codeCount':n=>`${n} QR code${n===1?'':'s'}`,'pdfQr.pagesLabel':count=>count===1?'Page':'Pages','pdfQr.kindLink':'Link','pdfQr.kindText':'Text','pdfQr.opensNewTab':'(opens in a new tab)','pdfQr.codeImage':'QR code','pdfQr.valueScroll':'QR code content (scrollable)',
  'pdfQr.noCodes':'No QR codes found','pdfQr.noCodesHint':'This PDF does not contain a readable QR code in either its embedded images or rendered page graphics.',
  'pdfQr.noImages':'No embedded images were found. The rendered PDF pages were still scanned.','pdfQr.imagesFailed':'The images in this PDF couldn’t be read.','pdfQr.renderFailures':pages=>`Page rendering failed on ${pages} page${pages===1?'':'s'}; results may be incomplete.`,'pdfQr.noneWithErrors':'No QR codes found.','pdfQr.noneFound':images=>`No QR codes found in ${images} image${images===1?'':'s'}.`,
  'pdfQr.imagesFailedDetails':errors=>`The images in this PDF couldn’t be read:\n\n${errors}`,
  'pdfQr.found':codes=>`Detection complete with ${codes} QR code${codes===1?'':'s'} found.`,'pdfQr.failed':error=>`Couldn’t scan this PDF: ${error}`,'pdfQr.invalidFile':'That isn’t a PDF. Choose a file that ends in .pdf and try again.',
  'pdfQr.decoderUnavailable':'The QR decoder couldn’t be loaded. Refresh the page and try again.','pdfQr.canvasError':'Your browser couldn’t create a preview image.','pdfQr.encodeError':'Your browser couldn’t save the QR preview image.','pdfQr.imageFailure':pages=>`Page(s) ${pages}`,
  'pdfQrDetector.sub':'Find QR codes in PDF images and list their pages.',
'pdfToJpg.previewEmpty':'Select a page on the left to preview it here.','pdfToJpg.previewError':'Could not render this page preview.','pdfToJpg.previewLoading':(name,page)=>`Rendering preview: ${name}, page ${page}...`,'pdfToJpg.previewFailed':error=>`Could not render preview: ${error}`,'pdfToJpg.ready':'Ready — add one or more PDF files','pdfToJpg.emptyList':'Drop PDF files here, or click this panel to browse.','pdfToJpg.dpi':'Output DPI','pdfToJpg.noFilesTitle':'No PDF files','pdfToJpg.noFiles':'Drop or select one or more PDF files to convert.','pdfToJpg.noPages':'This PDF does not contain any pages.','pdfToJpg.canvasError':'The browser could not create an image canvas.','pdfToJpg.encodeError':'The browser could not encode this page as a JPG.','pdfToJpg.imageEncodeError':'The browser could not encode this embedded image as a PNG.','pdfToJpg.loading':(i,n,name)=>`Loading ${i} / ${n}: ${name}...`,'pdfToJpg.loadingPage':(i,n,name,page,pages)=>`Loading ${i} / ${n}: ${name} (page ${page} / ${pages})`,'pdfToJpg.loaded':n=>`Ready — ${n} page(s) loaded. Pages are not selected.`,'pdfToJpg.loadErrorsTitle':'Could not load some PDFs','pdfToJpg.loadErrors':(problems,ignored)=>`${problems}${ignored?`\n\n${ignored} non-PDF file(s) ignored`:''}`,'pdfToJpg.exporting':(i,n,name,page)=>`Exporting ${i} / ${n}: ${name}, page ${page}...`,'pdfToJpg.nothingExported':n=>`No pages exported. ${n} page(s) failed.`,'pdfToJpg.exported':(pages,errors)=>`Done — exported ${pages} JPG(s)${errors?`; ${errors} page(s) failed`:''}.`,'pdfToJpg.doneTitle':'PDF conversion complete','pdfToJpg.doneMessage':(pages,name)=>`Exported ${pages} page(s) as JPG.\n\nDownloaded: ${name}`,'pdfToJpg.errorTitle':'PDF conversion finished with errors','pdfToJpg.errorMessage':problems=>`No JPG pages could be converted.\n\n${problems||'No pages were produced.'}`,'pdfToJpg.partialMessage':(done,total,problems)=>`Exported ${done} of ${total} page(s); some pages failed.\n\n${problems}`,'pdfToJpg.imagesDrop':'Drop one PDF here, or click to choose a file. Extracted images are saved as PNG files in a ZIP.','pdfToJpg.imagesReady':'Add one PDF to extract its embedded images.','pdfToJpg.downloadImages':'Download all images','pdfToJpg.imagesLoading':name=>`Reading ${name}...`,'pdfToJpg.imagesPage':(page,total,name)=>`Extracting images: page ${page} / ${total} — ${name}`,'pdfToJpg.imagesNone':'No embedded images were found.','pdfToJpg.imagesNoneFailed':'No embedded images could be extracted.','pdfToJpg.imagesDone':(count,errors)=>`Ready — ${count} image(s) extracted${errors?`; ${errors} item(s) could not be extracted`:''}.`,'pdfToJpg.imagesTitle':'Embedded image extraction','pdfToJpg.imagesPartial':(count,problems)=>`Extracted ${count} image(s), but some assets could not be extracted:\n\n${problems}`,'pdfToJpg.imagesFailed':error=>`Could not extract embedded images: ${error}`,'pdfToJpg.imageSizeError':'An embedded image is too large to safely process in this browser.','pdfToJpg.imageFormatError':'This embedded image format could not be decoded.','pdfToJpg.imageUnavailable':page=>`An embedded image on page ${page} was unavailable.`,  'resizer.sub':"Resize images and 'TRULY' set DPI in bulk",'resizer.dpi':'DPI','resizer.width':'WIDTH (PX)','resizer.height':'HEIGHT (PX)','resizer.widthName':'Width','resizer.heightName':'Height','resizer.reset':'Reset to defaults','resizer.output':'Select Output Folder','resizer.noFolder':'No folder selected','resizer.downloadMode':'This browser saves results as downloads (folder selection is unavailable).','resizer.drop':'Drag &amp; drop images here<br>(or click to browse)','resizer.ready':'Ready','resizer.selectFolder':'Please select an output folder first!','resizer.invalid':'Invalid input','resizer.dpiError':'DPI must be a positive whole number.','resizer.dimensionError':name=>`${name} must be blank or a positive whole number.`,'resizer.bothError':'Set both Width and Height, or leave both blank to keep original size.','resizer.processing':(i,n)=>`Processing ${i} / ${n}...`,'resizer.saving':(i,n,name)=>`Saving ${i} / ${n}: ${name}...`,'resizer.unsupported':ext=>`${ext||'this'} output isn't supported in the web version yet`,'resizer.encodeError':'The browser could not encode this format','resizer.sizeError':'saved size does not match','resizer.dpiMismatch':(actual,expected)=>`saved DPI is ${actual}, expected ${expected}`,'resizer.downloadTitle':'Ready to download','resizer.downloadMsg':n=>`All ${n} image(s) have finished processing. Click below to download them together.`,'resizer.downloadAll':'Download all','resizer.errorStatus':n=>`Done with ${n} error(s).`,'resizer.successStatus':n=>`Done. Processed ${n} file(s).`,'resizer.errorTitle':'Finished with errors','resizer.errorMsg':(ok,n,problems)=>`${ok} / ${n} file(s) processed successfully.\n\nFailed:\n${problems}`,'resizer.doneTitle':'Done','resizer.doneMsg':n=>`Processed ${n} file(s) successfully.`,
  'resizer.quality':'JPEG quality','resizer.qualityDefault':'100% (default)','resizer.dpiRange':'DPI must be 65535 or less.','resizer.dimensionMax':name=>`${name} must be 32767 px or less.`,'resizer.unsupportedInput':ext=>`${ext||'This file type'} is not a supported image type (JPG, PNG, BMP or WebP).`,'resizer.stretchNote':n=>`${n} image(s) have a different shape from the Width × Height you entered, so they were stretched to fit.`,'resizer.webpNote':n=>`${n} WebP file(s): the size was changed, but WebP files cannot store a DPI value.`,    'pdf.overwriteAll':'Overwrite all',  'pdf.fallback':n=>`${n} PDF(s) were downloaded because the browser did not allow saving beside the source file`,  'tool.creator.desc':'Images → Notebook','tool.topdf.desc':'Notebook → PDF','tool.pdfToJpg':'I PHILO PDF : Convert to JPG','tool.pdfToJpg.desc':'PDF → JPG','tool.pdfQrDetector.desc':'Find all QR codes in PDF file.','tool.jpgMaker.desc':'Notebook → JPG','tool.pagelock.desc':'Lock or unlock pages','tool.resizer.desc':'Resize images in bulk',
  'library.categoryLearnCraft':'LEARNCRAFT','tool.learncraft.short':'Canvas Extractor','tool.learncraft':'LearnCraft : Master Canvas Extractor','tool.learncraft.desc':'Read Master Canvas data',
  'guide.learncraft.step1.title':'Setup','guide.learncraft.step1.desc':'Install the extension once in your browser',
  'guide.learncraft.step2.title':'Extract','guide.learncraft.step2.desc':'Choose one of your open LearnCraft course tabs then hit Extract',
  'guide.learncraft.step3.title':'Done','guide.learncraft.step3.desc':'Play with you data',
  'guide.learncraft.details':'Why an extension?\n• A web page cannot see your other browser tabs. The extension reads them for this page. It only touches craft.learn.co.th tabs and sends nothing over the internet.\n\nBefore you extract\n• Log in to LearnCraft with your company account and open the course you want to extract.\n\nWhat you get\n• Course type, then every part, section, mission (Eggspace only), subsection and asset with the times LearnCraft shows.\n\nGoogle Sheets\n• Copy table gives one row per asset. Turn Repeat names off to leave repeated names blank.\n\nPicture\n• Export as PNG makes a sharp study-time schedule picture. Tick the rows to show, drag to reorder, rename titles and pick colors.',
  'mascot.tap':['Pew!','Bullseye!','Locked on.','Pew pew!','Nice tap!'],'mascot.rapid':'Easy there, soldier!','mascot.idleExtract':['Standing by. Pick a Master Canvas tab to read.','Tap me if you are bored.','Scope is clean. Ready when you are.'],'mascot.idleGolive':['Standing by.\nPick a course and I will take it to Ready.','Tap me if you are bored.','Scope is clean. Ready when you are.'],'mascot.runExtract':'Scanning the canvas…','mascot.runGolive':'On the mission…','mascot.win':'Mission complete!','mascot.warn':'Some need your attention.','mascot.oops':'That did not go to plan.','mascot.preview':'Preview ready.',
  'learncraft.sub':'Read Master Canvas tabs and extract some data from it.',
  'learncraft.checking':'Looking for the extension…','learncraft.missingTitle':'Install the extension (one time)',
  'learncraft.missingText':'A web page cannot see your other browser tabs. This extension lets Penguin Logistics list your LearnCraft tabs and read the course in the one you choose. Nothing leaves your browser.',
  'learncraft.installVisualLabel':'Five steps to install the extension','learncraft.installSubtitle':'Follow these 5 simple steps to connect Penguin Logistics with your LearnCraft tabs.','learncraft.installStep1Title':'Download the extension','learncraft.installStep1Description':'Download the Penguin Logistics extension ZIP file.','learncraft.installDownloadZip':'Download ZIP','learncraft.installStep2Title':'Open Chrome Extensions','learncraft.installStep2Description':'Open the Chrome extensions management page.','learncraft.installStep3Title':'Enable Developer Mode','learncraft.installStep3Description':'Turn on Developer mode in the top-right corner of the Chrome extensions page.','learncraft.installStep4Title':'Install the Extension','learncraft.installStep4Description':'Drag and drop the downloaded extension ZIP file into the Chrome extensions page.','learncraft.installStep5Title':'Refresh Penguin Logistics','learncraft.installStep5Description':'Return to this page and refresh it to activate the extension.','learncraft.installForceRefresh':'Force Refresh','learncraft.installVisual1':'Download the extension file','learncraft.installVisual2':'Open Chrome extensions page','learncraft.installVisual3':'Turn on Developer mode','learncraft.installVisual4':'Drag and drop the ZIP file','learncraft.installVisual5':'Come back to this page and press',
  'learncraft.internalPageActionTitle':'Extensions page address','learncraft.internalPageCopied':url=>`Copied ${url}. Paste it into your browser address bar and press Enter.`,'learncraft.internalPageCopyFail':url=>`Could not copy ${url}. Open a new tab, enter this address in the address bar, and press Enter.`,
  'learncraft.download':'Download extension','learncraft.downloadUpdate':'Download update','learncraft.downloadFail':'Could not prepare the download','learncraft.downloadFailedDetail':error=>`The extension ZIP could not be prepared. Check your connection and try again. Details: ${error}`,'learncraft.updateAvailable':version=>`Update available: v${version}. Update to continue.`,'learncraft.updateAvailableTitle':'Update the extension','learncraft.updateStepsLabel':'Six visual steps to update the extension','learncraft.updateDeleteOldVersionTitle':'Remove the old version','learncraft.updateDeleteOldVersionDescription':'On the extensions page, find “Penguin Logistics - LearnCraft bridge”, click Remove, and confirm.','learncraft.updateRequiredExtract':'Update the extension before extracting. Download the latest version, replace the files in its current folder, and click Reload on the extensions page.','learncraft.updateStep1':'Download the extension file','learncraft.updateStep2':'Open Chrome extensions page','learncraft.updateStep3':'Turn on Developer mode','learncraft.updateStep4':'Drag and drop the ZIP file','learncraft.updateStep5':'Remove the old version','learncraft.updateStep6':'Come back to this page and press','learncraft.updateChrome':'Copy chrome://extensions','learncraft.updateForceRefresh':'Force refresh','learncraft.updateCheckFailed':error=>`Could not check for extension updates: ${error}`,'learncraft.forceReset':'Force refresh','learncraft.noAssets':'No assets',
  'learncraft.duplicateTitle':'More than one copy of the extension is installed',
  'learncraft.duplicateText':(n,versions)=>`Chrome is running ${n} copies of the extension (${versions}). Every copy answers this page, so it can keep showing the old version, and one click could run twice. Keep only one copy.`,
  'learncraft.duplicate1':'Open the Chrome extensions page and find every card named "Penguin Logistics - LearnCraft bridge".',
  'learncraft.duplicate2':'Press Remove on every one of them, not only the old one.',
  'learncraft.duplicate3':'Download the extension again, drop the ZIP onto the extensions page once, then press Force refresh.',
  'learncraft.duplicateBlocked':'Remove the extra copies of the extension first (see the instructions above), then press Force refresh.',
  'learncraft.outdated':v=>`Extension v${v} is too old. Update it to continue.`,
  'learncraft.refresh':'Refresh tabs','learncraft.listing':'Looking at your tabs…','learncraft.listError':'Could not read the tabs','learncraft.listFailureDetail':error=>`Check that the extension is enabled, then try again. Details: ${error}`,
  'learncraft.noTabs':'No LearnCraft tabs are open in this browser. Open a course (Master Canvas → Overview) and press Refresh tabs.',
  'learncraft.tabsFound':(n,c)=>`${n} LearnCraft tab${n===1?'':'s'} open · ${c} course${c===1?'':'s'} found`,'learncraft.window':n=>`Window ${n}`,'learncraft.active':'Current tab',
  'learncraft.extract':'Extract','learncraft.extractWithVideo':'Extract with video','learncraft.extractReady':'Ready to extract','learncraft.coversMissing':n=>`${n} video preview${n===1?'':'s'} could not be loaded.`,'learncraft.reading':'Reading…','learncraft.readingElapsed':time=>`Reading the course... ${time} (can take a few minutes)`,'learncraft.switchingTabsIn':seconds=>`Switching tabs in ${seconds}…`,'learncraft.notConfirmed':'Not confirmed:','learncraft.extractComplete':n=>`Extraction complete · all ${n} detected headings confirmed open`,'learncraft.extractCompleteShort':'Extraction complete','learncraft.extractIncomplete':(confirmed,total,names)=>`Extraction incomplete · ${confirmed} of ${total} detected headings confirmed open${names?` · Not confirmed: ${names}`:''}`,'learncraft.extractError':'Could not read the course','learncraft.extractFailureDetail':error=>`The course could not be read. Refresh the course tab, make sure its Course Canvas has loaded, and try again. Details: ${error}`,
  'learncraft.extractBackgroundHelp':error=>`Extraction did not finish in the background: ${error}\n\nKeep Penguin Logistics in front. In Chrome on Mac, add craft.learn.co.th under Settings → Performance → “Always keep these sites active”. Then try again.`,
  'learncraft.noStructure':'This page has a Course Canvas, but its parts and sections could not be found. LearnCraft may have changed its layout, so the extension needs an update.','learncraft.noCanvas':'The Course Canvas card was not found. Open the course Overview page in that tab, wait until the canvas has loaded, then try again.',
  'learncraft.state.ready':'Ready','learncraft.state.loading':'Still loading','learncraft.state.asleep':'Tab is asleep – open it once','learncraft.state.notOverview':'Open the course Overview page','learncraft.state.login':'Not logged in','learncraft.state.other':'Not a Master Canvas page','learncraft.state.noAccess':'Could not read this tab',
  'learncraft.loggedIn':'Logged in','learncraft.loggedInAs':e=>`Logged in as ${e}`,'learncraft.notLoggedIn':'Not logged in','learncraft.loginUnknown':'Login not checked',
  'learncraft.kindTraditional':'Traditional','learncraft.kindEggspace':'Eggspace','learncraft.kindUnknown':'Unknown type',
  'learncraft.stat.part':'Parts','learncraft.stat.section':'Sections','learncraft.stat.mission':'Missions','learncraft.stat.subsection':'Subsections','learncraft.stat.asset':'Assets','learncraft.stat.time':'Total time',
  'learncraft.lv.part':'Part','learncraft.lv.section':'Section','learncraft.lv.mission':'Mission','learncraft.lv.subsection':'Subsection',
  'learncraft.showThrough':'Show through level',
  'learncraft.currentPosition':'NOW','learncraft.quickMath':'Quick Math','learncraft.backToTop':'Back to top',
  'learncraft.count':(n,l)=>`${n} ${l}${n===1?'':'s'}`,'learncraft.assetCount':n=>`${n} asset${n===1?'':'s'}`,'learncraft.empty':'empty','learncraft.lastUpdate':'Last update',
  'learncraft.copyTable':'Copy table','learncraft.copyCurrentView':'Copy current view','learncraft.downloadCsv':'Download as .csv','learncraft.copySummary':'Copy summary','learncraft.repeatNames':'Repeat names','learncraft.repeatNamesOnHelp':'Course names and times appear on every row.','learncraft.repeatNamesOffHelp':'Repeated course names and times are left blank.',
  'timestampMaker.sub':'Fill Page and Problem number for assets in an open Master Canvas.',
  'timestampMaker.extensionMissing':'Install or enable the LearnCraft extension in Canvas Extractor, then return here.',
  'timestampMaker.extensionOutdated':(current,required)=>`Extension v${current} is too old. Update it to v${required} or later in Canvas Extractor.`,
  'timestampMaker.chooseCourse':'Choose an open Master Canvas',
  'timestampMaker.loadAssets':'List assets',
  'timestampMaker.loadingAssets':code=>`Reading all assets from ${code}…`,
  'timestampMaker.loaded':(count,code)=>`Loaded ${count} assets from ${code}.`,
  'timestampMaker.loadFailed':error=>`Could not load the assets: ${error}`,
  'timestampMaker.noCourses':'No open Master Canvas courses are ready. Open a course Overview and refresh the list.',
  'timestampMaker.noAssetsInCourse':'No assets were found in this course.',
  'timestampMaker.videoOnly':'Page no. and Pb no. can only be filled for video assets without a filled timestamp. Values are prefilled from matching text in asset titles when available. Other assets and empty sections are shown for context.',
  'timestampMaker.assetCount':count=>`${count} assets`,
  'timestampMaker.dateFilters':'Recording date',
  'timestampMaker.dateFilterOrder':'Oldest first',
  'timestampMaker.allDates':'All dates',
  'timestampMaker.unknownDate':'Date unknown',
  'timestampMaker.dateFilterHint':'Click one day or month to filter · Day color shows unfilled assets · A day badge shows its asset count',
  'timestampMaker.clearDates':'Clear',
  'timestampMaker.showingStats':(shown,total,active)=>`${active?`Showing ${shown} of ${total}`:shown} assets`,
  'timestampMaker.filledLabel':'Filled','timestampMaker.unfilledLabel':'Unfilled',
  'timestampMaker.changeCourse':'Choose another course',
  'timestampMaker.pageNo':'Page no.',
  'timestampMaker.problemNo':'Pb no.',
  'timestampMaker.valuesCopied':'Values copied.','timestampMaker.valuesPasted':'Values pasted.','timestampMaker.copyFailed':'Could not copy Page/Pb values. Check clipboard access.',
  'timestampMaker.pasteInvalid':'Paste one or two columns of values; each value must be 40 characters or fewer.',
  'timestampMaker.pasteTooManyRows':'The pasted rows exceed the remaining visible, editable assets. No values were changed.',
  'timestampMaker.rangeSelected':count=>`${count} asset${count===1?'':'s'} selected`,'timestampMaker.rangeCopyHint':'to copy','timestampMaker.rangeClearHint':'to clear','timestampMaker.clearRange':'Clear selection',
  'timestampMaker.lockedTimestamp':'Timestamp already filled',
  'timestampMaker.lockedVideoOnly':'This asset is not a video',
  'timestampMaker.select':'Select',
  'timestampMaker.location':'Part / Section / Subsection',
  'timestampMaker.asset':'Asset',
  'timestampMaker.selectAsset':title=>`Select ${title}`,
  'timestampMaker.pageFor':title=>`Page no. for ${title}`,
  'timestampMaker.problemFor':title=>`Pb no. for ${title}`,
  'timestampMaker.previewVideo':title=>`Preview video: ${title}`,
  'timestampMaker.previewVideoAction':'Preview',
  'timestampMaker.videoPreview':'Video preview',
  'timestampMaker.videoPreviewFor':title=>`Video preview: ${title}`,
  'timestampMaker.closeVideoPreview':'Close',
  'timestampMaker.videoZoomHint':'Ctrl + scroll to zoom; drag the video to pan',
  'timestampMaker.videoPlaybackError':'This recording could not be loaded. Check your LearnCraft access and try again.',
  'timestampMaker.videoAutoplayBlocked':'Playback could not start automatically. Press Play to start the video.',
  'timestampMaker.unnamedAsset':'Unnamed asset',
  'timestampMaker.pending':count=>`${count} asset${count===1?'':'s'} will be updated.`,
  'timestampMaker.noSelection':'Check one or more assets to fill.',
  'timestampMaker.noChanges':'Enter a Page no. or Pb no. to update.',
  'timestampMaker.confirm':'Fill timestamp fields',
  'timestampMaker.stop':'Stop',
  'timestampMaker.stopping':'Stopping…',
  'timestampMaker.stoppingAfterCurrent':'Stopping after the current asset group is saved and verified…',
  'timestampMaker.confirmPrompt':count=>`Fill Page no. / Pb no. for ${count} asset(s)? Each timestamp dialog will be saved. The Master Canvas itself will not be saved.`,
  'timestampMaker.working':'Filling…',
  'timestampMaker.workingSwitch':count=>`Switching to LearnCraft to fill ${count} asset(s)…`,
  'timestampMaker.workingDetail':count=>`Applying values to ${count} asset(s). Keep the LearnCraft tab open.`,
  'timestampMaker.progressAsset':(current,total,title)=>`Filling ${current}/${total}: ${title}`,
  'timestampMaker.progressDone':(current,total,title)=>`Saved ${current}/${total}: ${title}`,
  'timestampMaker.progressError':(current,total,title)=>`Stopped at ${current}/${total}: ${title}`,
  'timestampMaker.done':count=>`Filled and saved timestamp details for ${count} asset(s). Review the course, then save the Master Canvas in LearnCraft.`,
  'timestampMaker.stopped':(done,total)=>`Stopped after ${done} of ${total} asset(s) completed. The current asset was allowed to finish.`,
  'timestampMaker.partialResult':(done,total,error)=>`Filled ${done} of ${total} asset(s). Stopped at the first problem: ${error} Review the course before continuing.`,
  'timestampMaker.failed':error=>`Could not fill timestamp fields: ${error}`,
  'timestampMaker.unknownError':'Unknown error',
  'timestampMaker.type':'Type',
  'timestampMaker.saveNote':'Blank fields are left unchanged. The tool saves each timestamp dialog so it can continue to the next asset, but does not save the Master Canvas. Review and save the course in LearnCraft when finished.',
  'learncraft.clear':'Clear','learncraft.selectAsset':title=>`Select asset: ${title}`,'learncraft.selectNodeAssets':title=>`Select all assets in: ${title}`,'learncraft.selectedAssets':n=>`${n} asset${n===1?'':'s'} selected`,'learncraft.selectedDuration':time=>`Total duration ${time}`,'learncraft.selectedMissingDuration':n=>`Duration unavailable for ${n} selected asset${n===1?'':'s'}`,'learncraft.clearSelection':'Clear selection',
  'learncraft.copied':n=>`Copied ${n} rows – ready to paste into Google Sheets!`,'learncraft.copiedSummary':'Summary copied','learncraft.copyTitle':'Copy title','learncraft.copyTime':'Copy time','learncraft.copiedTitle':'Title copied','learncraft.copiedTime':'Time copied','learncraft.copiedShort':'Copied','learncraft.copyFailShort':'Copy failed','learncraft.copyFail':'The browser blocked copying',
  'learncraft.gaps':(n,names)=>`${n} item${n===1?' has':'s have'} nothing inside (${names}).`,
  'learncraft.timeIssues':n=>`${n} time${n===1?'':'s'} do not add up:`,'learncraft.timeMismatch':(shown,sum)=>`shown ${shown}, items inside add up to ${sum}`,
  'learncraft.exportPng':'Export as PNG',
  'pe.title':'Export as PNG','pe.close':'Close',
  'pe.secRows':'1 · Choose rows','pe.rowLevel':'Rows show','pe.groupLevel':'Group under','pe.noGroups':'No groups',
  'pe.dragHint':'Tick to include · drag the dots to reorder · click a name to rename','pe.all':'Select all','pe.none':'Select none',
  'pe.secShow':'2 · Header and labels','pe.showHeader':'Header bar','pe.showCode':'Course code','pe.showTotal':'Total time','pe.showGroupTotals':'Group totals','pe.showNumbers':'Row numbers','pe.restartNumbers':'Restart numbers in each group',
  'pe.imgTitle':'Title','pe.totalLabel':'Total label','pe.colNo':'Number column','pe.colTitle':'Title column','pe.colTime':'Time column','pe.colUnit':'Time unit note','pe.groupTotalLabel':'Group total label',
  'pe.secColors':'3 · Colors','pe.headerColor':'Header color','pe.accentColor':'Accent color',
  'pe.secOutput':'4 · Output','pe.images':'Images','pe.single':'One image','pe.splitMany':'Split into several','pe.rowsPerImage':'Rows per image','pe.sharpness':'Sharpness','pe.sharp2':'Sharp · 2160 px','pe.sharp3':'Extra sharp · 3240 px','pe.reset':'Reset to the default look',
  'pe.loadingFonts':'Loading fonts…','pe.previewLabel':'Preview of the exported image','pe.zoomIn':'Zoom in','pe.zoomOut':'Zoom out','pe.fit':'Fit','pe.zoomBar':'Preview zoom','pe.custom':'Custom colors','pe.viewLabel':'Preview of the image. Plus and minus zoom, and the arrow keys move a zoomed image.','pe.viewTip':'Scroll to zoom · Drag to move when zoomed · Double-click to fit',
  'pe.copy':'Copy image','pe.download':'Download PNG','pe.downloadZip':n=>`Download ZIP (${n} PNGs)`,'pe.copied':'Copied','pe.copyFail':'Copy failed','pe.failTitle':'Could not export the image',
  'pe.drag':'Drag to reorder','pe.dragRow':title=>`Move row: ${title} (the Up and Down arrow keys work too)`,'pe.dragGroup':title=>`Move group: ${title} (the Up and Down arrow keys work too)`,
  'pe.includeRow':title=>`Include row: ${title}`,'pe.includeGroup':title=>`Include every row in: ${title}`,'pe.editHint':'Click to rename','pe.editName':title=>`Rename: ${title}`,
  'pe.allRows':'All rows','pe.fold':'Fold or unfold','pe.groupCount':(on,all,time)=>`${on}/${all} · ${time}`,
  'pe.imageN':n=>`Image ${n}`,'pe.nothing':'Nothing is ticked yet','pe.summary':(rows,time)=>`${rows} row${rows===1?'':'s'} · ${time}`,'pe.imagesCount':n=>`${n} images`,
  'pe.fontFallback':'The bundled font could not load, so the picture uses your computer font instead.','pe.tooTall':'This is too tall for one image, so it was split automatically.',
  'pe.scaleReduced':h=>`This image is very tall (${h} px), so sharpness was lowered to fit. Split it into several images for full sharpness.`,'pe.longImage':'This image is very long. Splitting it into several images keeps the text easier to read when it is forwarded.',
  RELEASES:[
    {
      version:'v3.9.0',
      date:'9 December 2026',
      sections:[
        {title:'Added',items:[
          '<strong>Canvas Extractor</strong> now includes an <strong>Extract with video</strong> button that loads recording previews alongside the course structure, adding a <strong>Preview</strong> button to video assets so you can watch them directly in the results.'
        ]},
        {title:'Changed',items:[
          '<strong>SMART Notebook : File Creator</strong> now displays an inline completion notice above the save button when a notebook finishes building, replacing the popup dialog.',
          'Redesigned the <strong>Ultimate Go Live</strong> browser extension popup (v1.4.0) with cleaner course cards, clearer options, and an improved step-timeline run log.'
        ]},
        {title:'Fixed',items:[
          'Fixed the default page canvas size of .notebook files created by <strong>SMART Notebook : File Creator</strong> so pages fit properly right when opened in SMART Notebook.',
          'Fixed layout, text wrapping, and spacing on the <strong>About Us</strong> page for mobile screens.'
        ]}
      ]
    },
    {
      version:'v3.8.0',
      date:'1 December 2026',
      sections:[
        {title:'Added',items:[
          'New feature of <strong>Canvas Extractor</strong>, Export as PNG. It let you pick the rows to show, drag to reorder, rename titles, choose a color, and download as PNG (or copy it to paste into chat). Inspired by Phat and Thitikorn.'
        ]},
        {title:'Changed',items:[
          'Updated the <strong>Canvas Extractor</strong> demo video.',
          'Redesigned the <strong>About Us</strong> page.',
          '<strong>SMART Notebook : Convert to JPG</strong> now downloads exports of up to 5 pages as separate JPG files instead of one ZIP archive. Exports of more than 5 pages still download as a single ZIP.',
          'Merry Christmas!'
        ]},
        {title:'Fixed',items:[
          'Reworked the <strong>LearnCraft : Ultimate Go Live</strong> logic.'
        ]}
      ]
    },
    {
      version:'v3.7.2',
      date:'14 November 2026',
      sections:[
        {title:'Fixed',items:[
          'unslop 2'
        ]}
      ]
    },
    {
      version:'v3.7.1',
      date:'13 November 2026',
      sections:[
        {title:'Fixed',items:[
          'unslop 1'
        ]}
      ]
    },
    {
      version:'v3.7.0',
      date:'12 November 2026',
      sections:[
        {title:'Added',items:[
          '<strong><span class="release-brand-trigger"><span class="release-brand-gradient" tabindex="0">I Philo PDF</span><span class="release-brand-links" aria-label="I Philo PDF links"><a class="release-link-preview" data-preview-url="https://shop.farose.studio/products/i-philo-u" href="https://shop.farose.studio/products/i-philo-u" target="_blank" rel="noopener noreferrer">I Philo U<span class="release-link-preview-card" aria-hidden="true"><span class="release-link-preview-fallback"><strong>I Philo U</strong><small>shop.farose.studio</small></span><img class="release-link-preview-image" width="200" height="125" alt="" referrerpolicy="no-referrer" decoding="async"></span></a><a class="release-link-preview" data-preview-url="https://www.ilovepdf.com/" href="https://www.ilovepdf.com/" target="_blank" rel="noopener noreferrer">iLovePDF<span class="release-link-preview-card" aria-hidden="true"><span class="release-link-preview-fallback"><strong>iLovePDF</strong><small>www.ilovepdf.com</small></span><img class="release-link-preview-image" width="200" height="125" alt="" referrerpolicy="no-referrer" decoding="async"></span></a></span></span> : QR Detector</strong> finds and lists QR codes embedded in PDF images. You can download each detected QR code or open the PDF directly to the page where it appears.',
        ]},
        {title:'Changed',items:[
          `Standardized progress bars in <strong>SMART Notebook : File Creator</strong> and <strong>Convert to PDF</strong>.`,
          `Standardized dropzone hover feedback across <strong>SMART Notebook : File Creator</strong>, <strong>Convert to PDF</strong>, <strong>Image Resizer</strong>, and <strong>${I_PHILO_PDF_BRAND} : Convert to JPG</strong>.`,
          '<strong>SMART Notebook : Convert to PDF</strong> now opens with an empty progress bar and displays “Just drop your .notebook files” when ready.',
          '<strong>SMART Notebook : File Creator</strong> and <strong>Convert to JPG</strong> now have clearer file-selection controls: <strong>Browse</strong> is now <strong>Add Images</strong> or <strong>Add .notebook</strong>, respectively. <strong>SMART Notebook : Convert to JPG</strong> also opens in Medium icons view, and its view-toggle icon reflects the active view.'
        ]},
        {title:'Fixed',items:[
          'Duplicate asset names are now supported in <strong>LearnCraft : Timestamp Maker</strong>, so assets that reuse a title no longer confuse the fill. Reported by Paradol.',
          'Typing Page/Pb values in <strong>LearnCraft : Timestamp Maker</strong> no longer triggers keybinds unintentionally. Reported by Paradol.',
          '<strong>LearnCraft : Ultimate Go Live</strong> confirms its dialogs more reliably.'
        ]}
      ]
    },
    {
      version:'v3.6.2',
      date:'10 November 2026',
      sections:[
        {title:'Changed',items:[
          'Redesigned the <strong>Image Resizer</strong> progress bar.'
        ]}
      ]
    },
    {
      version:'v3.6.1',
      date:'9 November 2026',
      sections:[
        {title:'Added',items:[
          'More animations across the app.'
        ]}
      ]
    },
    {
      version:'v3.6.0',
      date:'8 November 2026',
      sections:[
        {title:'Added',items:[
          'Introduce Light mode.',
          'New suggestion rules to <strong>LearnCraft : Timestamp Maker</strong> to make recommendations more relevant.'
        ]},
        {title:'Changed',items:[
          'Refined the animation after clicking Extract in <strong>LearnCraft : Master Canvas Extractor</strong>.',
          'Improved the hover effects for the Page and Pb fields in <strong>LearnCraft : Timestamp Maker</strong>.',
          'Improved mobile layout for a better experience on smaller screens.'
        ]},
        {title:'Fixed',items:[
          'Fixed path normalization in <strong>SMART Notebook : Convert to JPG</strong>, which prevented .notebook files from being added.'
        ]}
      ]
    },
    {
      version:'v3.5.0',
      date:'7 November 2026',
      sections:[
        {title:'Added',items:[
          '<strong>SMART Notebook : File Creator</strong> advanced mode creates and groups pages, renames them as you build the file, and suggests page names. Requested by Jatupon.',
          '<strong>SMART Notebook : Convert to JPG</strong> exports notebook pages as JPG images.',
          '<strong><span class="release-brand-trigger"><span class="release-brand-gradient" tabindex="0">I Philo PDF</span><span class="release-brand-links" aria-label="I Philo PDF links"><a class="release-link-preview" data-preview-url="https://shop.farose.studio/products/i-philo-u" href="https://shop.farose.studio/products/i-philo-u" target="_blank" rel="noopener noreferrer">I Philo U<span class="release-link-preview-card" aria-hidden="true"><span class="release-link-preview-fallback"><strong>I Philo U</strong><small>shop.farose.studio</small></span><img class="release-link-preview-image" width="200" height="125" alt="" referrerpolicy="no-referrer" decoding="async"></span></a><a class="release-link-preview" data-preview-url="https://www.ilovepdf.com/" href="https://www.ilovepdf.com/" target="_blank" rel="noopener noreferrer">iLovePDF<span class="release-link-preview-card" aria-hidden="true"><span class="release-link-preview-fallback"><strong>iLovePDF</strong><small>www.ilovepdf.com</small></span><img class="release-link-preview-image" width="200" height="125" alt="" referrerpolicy="no-referrer" decoding="async"></span></a></span></span> : Convert to JPG</strong> converts PDF pages into JPG images.',
          'Tool navigation categories can now be collapsed.',
          'New scrollbar design.'
        ]},
        {title:'Changed',items:[
          'Redesigned the whole website. Cleaner, easier to use.',
          '<strong>SMART Notebook : Convert to PDF</strong> now handles notebooks with nested groups and renamed internal page files, preserving the correct page order in the converted PDF.',
          'Removed the Q and E menu-switch buttons. Space now switches tools globally, and no longer launches a tool from the landing page.'
        ]}
      ]
    },
    {
      version:'v3.4.0',
      date:'5 November 2026',
      sections:[
        {title:'Added',items:[
          '<strong>LearnCraft : Timestamp Maker</strong> lists course assets, helps select recordings by date, previews the selected assets and fills their timestamps.',
          '<strong>Convert to JPG</strong> turns SMART Notebook pages into image files.',
          '<strong>Canvas Extractor</strong>: Copy current view copies the displayed course outline, including collapsed sections as summary rows.',
          '<strong>Install extension</strong>, <strong>Update extension</strong>, and <strong>How to use</strong> buttons are available for LearnCraft tools. Press Y to open the relevant video guide.',
          'The browser extension now includes a <strong>Visit site</strong> link to open Penguin Logistics directly.'
        ]},
        {title:'Changed',items:[
          'Reorganized the landing page to make tools easier to find.',
          'Redesigned the tool layout to provide more workspace.',
          'Removed the cursor glow effect.',
          'Moved <strong>Page Locker</strong> to the Archive section as a legacy tool.',
          'LearnCraft tool workspaces now stay in place when switching tools or navigating the menu.',
          'LearnCraft tools detect a missing extension faster.',
          '<strong>File Creator</strong>: Can now use the mouse wheel to zoom the image preview.'
        ]}
      ]
    },
    {version:'v3.3.0',date:'1 November 2026',sections:[{title:'Added',items:['<strong>LearnCraft : Master Canvas Extractor</strong> reads the structure and timing of an open LearnCraft course, including its parts, sections, missions, subsections and assets, and comes with several useful features.','<strong>LearnCraft : Ultimate Go Live</strong> helps take a Master Canvas and its linked variants to Ready from the web app or extension popup.']},{title:'Changed',items:['The landing page now groups tools into SMART Notebook, Image Tools and LearnCraft categories.','Loy Krathong festival!']},{title:'Fixed',items:['<strong>SMART Notebook : Convert to PDF</strong> keeps pages that cannot be drawn in their original position as crossed-out blank pages, so later PDF pages stay in the correct order.']}]},
    {version:'v3.2.1',date:'29 October 2026',sections:[{title:'Added',items:['Hover over a Quick Guide step to highlight the related controls in its tool.','After choosing a tool, press Space to switch to the next tool. The shortcut is shown in the tool selector.','New home screen animation.','A small redesign of the About Us page.']}]},
    {version:'v3.2.0',date:'28 October 2026',sections:[{title:'Added',items:['New home screen with a card for each tool. Press Space to jump straight into <strong>File creator</strong>.','Tools now live in a side list grouped by category. Press 1–4 to switch tools. This replaces the old carousel and the All Tools window.','Each tool has a Quick Guide with short steps and a Detailed Guide &amp; Tips section. Press I to open or close the detailed guide.','<strong>File creator</strong>: Up / Down arrow keys now move the selection in the image list.','The About Us page now shows the project line count.','A warning appears if you try to close the tab while a tool is working, or while <strong>File creator</strong> still holds images.']},{title:'Changed',items:['<strong>Convert to pdf</strong> always keeps the original page size, so the Sharpness option is gone. Only JPEG quality remains (default 90%).','<strong>Image Resizer</strong> now defaults to 100% JPEG / WebP quality (was 75%).','<strong>Convert to pdf</strong> skips videos, audio and thumbnails inside notebooks, so big files convert faster and use less memory.','<strong>File creator</strong> is smoother: clicking a row no longer rebuilds the whole list, and the same preview is not decoded twice.','Tool layouts now adapt better to narrow screens. On wider screens, the tool selector stays on the left and Quick Guide stays on the right, with both panels at equal height.','<strong>Image Resizer</strong>: Reset to defaults now aligns with JPEG / WebP quality, the output-folder control has moved up, and the dropzone fills the available space.','Long jobs no longer slow down when the browser tab is in the background.','<strong>Page locker</strong> asks for save permission for each file picked one by one, and falls back to download if refused.','Cleaner buttons and a tidier Release Notes timeline line.']},{title:'Fixed',items:['Notebooks with <strong>Thai file names</strong>: images were silently dropped in <strong>Convert to pdf</strong> and could break in <strong>Page locker</strong>. Names are now read correctly, and Thai names are kept when the file is saved back.','<strong>Image Resizer</strong> never overwrites the original when a file with the same name exists.','<strong>Convert to pdf</strong> no longer shows one browser permission prompt per .notebook file.']}]},
    {version:'v3.1.5',date:'27 October 2026',sections:[{title:'Changed',items:['<strong>SMART Notebook : Convert to pdf</strong> now converts with a built-in converter that runs in your browser instead of downloading a PDF engine of about 30 MB. The tool is ready instantly, the setup steps are gone, and it uses less memory.','Very large pages are now scaled down to fit the limit of the browser, which is needed on iPhone and iPad. A page that takes longer than 60 seconds to draw is skipped and reported instead of freezing the conversion.','Removed the old PDF engine files that earlier versions stored in your browser, freeing about 30 MB.']}]},
    {version:'v3.1.4',date:'26 October 2026',sections:[{title:'Fixed',items:['Fixed the cursor glow in <strong>SMART Notebook : File creator</strong> covering the image preview, disappearing from the file list after adding files, and staying frozen after dragging files in.','Fixed <strong>SMART Notebook : Convert to pdf</strong> showing "PDF tools ready." and a full progress bar before setup had actually finished.']},{title:'Changed',items:['<strong>SMART Notebook : Convert to pdf</strong> now shows how many setup steps are done and how many are left before the PDF tools are ready.']}]},
    {version:'v3.1.3',date:'22 October 2026',sections:[{title:'Fixed',items:['Fixed the <strong>Image Resizer</strong> error message so it lists the files that could not be processed.','Fixed <strong>Image Resizer</strong> retrying files that are too large or damaged on the main page, which could freeze the browser. Very large images are now refused with a clear message instead of crashing the tab, and the time allowed per image grows with its size.','Fixed new updates sometimes not loading because of stale cached files, including old PDF engine files staying in the browser after an engine update and a failed engine start never being retried.','Fixed <strong>SMART Notebook : Convert to pdf</strong> logic by adding the fast path. Pages with no handwriting are now processed faster.','Fixed <strong>Convert to pdf</strong> losing finished PDFs when the browser would not let it save into the folder: they are downloaded instead.','Fixed <strong>SMART Notebook : File creator</strong> moving a row to the end when it was dropped outside the list, and rows sometimes refusing to drag.']},{title:'Added',items:['An <strong>Original size</strong> option in <strong>SMART Notebook : Convert to PDF</strong> prevents pictures from being shrunk.','<strong>SMART Notebook : Convert to PDF</strong> now includes an <strong>Overwrite all</strong> option.','<strong>Image Resizer</strong> now offers JPEG / WebP quality controls, warns when images are stretched, and notes when WebP cannot store DPI.']},{title:'Changed',items:['Improved <strong>Image Resizer</strong> performance by reducing memory use by about half, and results are now saved as soon as each file finishes. (processes 30% faster)','Images that already have the requested size now only get their DPI changed, with no re-compression.','<strong>Image Resizer</strong> results are now downloaded as one zip file when the browser cannot save into a folder.','Pictures are decoded once instead of twice in <strong>SMART Notebook : File creator</strong>, so notebooks are built faster.']}]},
    {version:'v3.1.2',date:'20 October 2026',sections:[{title:'Changed',items:['Improved <strong>Image Resizer</strong> performance with parallel file processing, making it 6x faster than before.']}]},
    {version:'v3.1.1',date:'20 October 2026',sections:[{title:'Added',items:['The fullscreen preview in <strong>SMART Notebook : File Creator</strong> now has zoom controls; use the mouse wheel or the buttons on the right.','You can drag to pan the fullscreen preview in <strong>SMART Notebook : File Creator</strong> while zoomed in.']},{title:'Changed',items:['The fullscreen preview now opens at the zoom level you were viewing in the preview pane.']},{title:'Fixed',items:['Fixed the fullscreen preview button in <strong>SMART Notebook : File creator</strong> not responding while the image was zoomed in.']}]},
    {version:'v3.1.0',date:'19 October 2026',sections:[{title:'Added',items:['The preview in <strong>SMART Notebook : File Creator</strong> can now be panned while zoomed in.','Alt + click opens an image at full size in <strong>SMART Notebook : File Creator</strong>.','The Release Notes page now includes animations.','Press Space to start the recommended tool.']},{title:'Changed',items:['Prevented the A/D keys from switching tools while a popup is open.','Improved <strong>SMART Notebook : File creator</strong> and <strong>SMART Notebook : Page locker</strong> performance.']}]},
    {version:'v3.0.0',date:'16 October 2026',transition:true,sections:[{title:'Changed',items:['Moved from the Windows .exe application to a web app, with a redesigned interface and tools that run in your browser.']}]},
    {version:'v2.2.1',date:'13 October 2026',sections:[{title:'Added',items:['<strong>SMART Notebook : File Creator</strong> now shows a translucent preview of an image while you drag it.']},{title:'Changed',items:['Improved the display while dragging image files in <strong>SMART Notebook : File creator</strong>.','Improved the feel of dragging image files in <strong>SMART Notebook : File creator</strong>.']},{title:'Fixed',items:['Fixed each tool window so it returns to its default size when switching tools.']}]},
    {version:'v2.2.0',date:'12 October 2026',sections:[{title:'Important',items:['Updates from older versions may take slightly longer. Please do not close the app until the update finishes (within 2 minutes).']},{title:'Changed',items:['Reworked the app to use hidden-portable logic for faster startup.']},{title:'Fixed',items:['Improved icon sharpness.']}]},
    {version:'v2.1.1',date:'3 October 2026',sections:[{title:'Changed',items:['Renamed <strong>SMART Notebook : Convert to pdf</strong>.','Updated instructions for <strong>SMART Notebook : File creator</strong> and <strong>Image Resizer</strong>.']},{title:'Fixed',items:['Adjusted the <strong>Image Resizer</strong> drop zone.']}]},
    {version:'v2.1.0',date:'30 September 2026',sections:[{title:'Added',items:['<strong>SMART Notebook : Convert to PDF</strong> is now available.']},{title:'Changed',items:['Changed library handling to reduce app size.']}]},
    {version:'v2.0.0',date:'24 September 2026',sections:[{title:'Added',items:['<strong>SMART Notebook : File Creator</strong> creates SMART Notebook files from images.']},{title:'Changed',items:['Renamed <strong>PageLock</strong> to <strong>SMART Notebook : Page locker</strong>.','Improved startup and changed tool selection to a dropdown.','Updated the title bar and pop-up theme.','Updated tool instructions.']},{title:'Fixed',items:['Fixed pop-up positioning.','Fixed background logic for each tool.']}]},
    {version:'v1.0.1',date:'22 September 2026',sections:[{title:'Changed',items:['Updated the instructions on the About Us page.']}]},{version:'v1.0.0',date:'22 September 2026',sections:[{title:'Release',items:['First release of .exe format.']}]},
    {version:'v0.0.0',date:'June 2024',sections:[{paragraphs:[
      `I started this project because creating course materials in SMART Notebook felt repetitive and time-consuming. It was even more work for LearnCraft courses, where each question has its own page.`,
      `Locking every page meant clicking through the file and locking each one by hand. I thought a program could automate that. But .notebook is a fairly specialized file format, and there weren’t many tools online for working with it. It’s an older format developed by an EdTech company (or so I believe), so I decided to build a tool on my own.`,
      `The first version could do just one thing: lock every page in a .notebook file. It worked by using graphical user interface (GUI) automation to simulate mouse clicks and keyboard presses, going through the pages one by one. It turned out that performance varied from device to device. The process depended on the system’s speed, so it could be unreliable on slower ones.`,
      `It was the first solution that came to my mind. I was tired of clicking and locking every page myself, so I wrote a program to do the clicking for me. Simple enough, right? lol`,
      `Since it didn’t work reliably on every device, I went back and investigated the .notebook file structure. After a lot of research, I found that it’s a type of ZIP archive containing several kinds of data. (You can even try it yourself: change a .notebook file’s extension to .zip and open it.) The pages are stored as .svg files, with an .xml file defining their properties.`,
      `That meant I could lock or unlock every page at once by changing the relevant attributes and saving the files back into the archive. This approach works regardless of the device’s speed. I was very happy when I first figured that out lol.`,
      `Back then, AI wasn’t as capable or as accessible as it is today, so I used the little Python knowledge I had and kept working on it until I could share it with my team.`,
      `As AI became more capable and easier to access, I returned to what I had learned and rebuilt the project from the very start. That eventually became this web app.`
    ]}]}
  ],
  'tool.golive.short':'Ultimate Go Live','tool.golive':'LearnCraft : Ultimate Go Live','tool.golive.desc':'Put course to Ready',
  'golive.sub':'Takes courses to Ready: it approves the Master Canvas, then updates every variant you selected.',
  'golive.safety':'If LearnCraft shows something unexpected, the tool stops and says what it saw.',
  'golive.noMaster':'No Master Canvas tab is open. Open the course Master Canvas page, then press Refresh tabs.',
  'golive.checkAgain':'Check again','golive.tabUsable':'Ready to Go Live','golive.needUpdate':'Update the extension first',
  'golive.preview':'Preview','golive.previewTitle':'Shows the next click without clicking anything','golive.goLive':'Go Live',
  'golive.optClose':'Close variant tabs when they are ready','golive.optCloseHelp':'Tabs for variants that need attention will stay open.',
  'golive.confirmTitle':code=>`Take ${code} to Ready?`,
  'golive.confirmText':n=>n?`The tool will approve the Master, then update the ${n} selected variant${n===1?'':'s'} until each one is Ready. You can press Stop at any time.`:'The tool will approve the Master only. No variants will be updated. You can press Stop at any time.',
  'golive.chooseVariantsButton':'Choose variants','golive.chooseVariantsTitle':'Choose variants to update','golive.masterAlwaysReady':'The Master will be taken to Ready in every run.','golive.selectAll':'Select all','golive.clear':'Clear','golive.selectedVariants':(selected,total)=>`${selected} of ${total} variants selected`,
  'golive.confirmStart':'Start','golive.confirmCancel':'Cancel',
  'golive.running':'Working…','golive.progressVariants':(done,total,remaining)=>`Working… ${done} of ${total} variants done · ${remaining} remaining`,'golive.elapsed':time=>`${time} elapsed`,'golive.stop':'Stop','golive.stopping':'Stopping… the click in progress finishes first.',
  'golive.masterRow':'Master Canvas','golive.variantsHeading':'Variants','golive.waitingForMaster':'Waiting for the Master to be ready',
  'golive.chip.queued':'Queued','golive.chip.working':'Working','golive.chip.done':'Ready','golive.chip.failed':'Needs attention',
  'golive.clicked':label=>`Clicked ${label}`,'golive.waitClick':'Waiting for LearnCraft to respond','golive.waitDialog':'Waiting for the dialog to finish processing',
  'golive.waitLoad':'Waiting for the page to load','golive.ready':'Ready','golive.noNeedGoLive':'No need to Go Live','golive.masterReady':'Master is ready',
  'golive.variantCount':n=>`${n} variant${n>1?'s':''}`,
  'golive.did.update-master-alert':'the red Master Update','golive.did.confirm-master-update':'Confirm the Master Update',
  'golive.did.confirm-submit-for-approval':'Submit in “Submit for Approval ?”',
  'golive.did.submit-for-approval':'Submit for Approval','golive.did.approve':'Approve','golive.did.confirm-master-approval':'Submit in “Confirm Approval ?”',
  'golive.did.tick-ignore-timestamp':'“Ignore Asset without Timestamp”','golive.did.approve-master-after-ignore':'Approve (timestamps ignored)',
  'golive.did.approve-after-ignore':'Approve in the timestamp dialog','golive.did.submit-after-ignore':'Submit in the timestamp dialog',
  'golive.did.update-alert':'the red Update','golive.did.confirm-update':'Update in the confirmation','golive.did.submit-as-ready':'Submit as Ready',
  'golive.did.confirm-submit-ready':'Submit in “Submit for Ready ?”','golive.did.update-green':'the green Update',
  'golive.stopped':'Stopped. Check the course by hand.','golive.timeout':'The 15-minute run limit was reached. Check the course by hand.','golive.partial':'Some variants need attention',
  'golive.doneMaster':'Done. The Master Canvas is ready.','golive.done':n=>`Done. ${n} variant${n===1?'':'s'} ready.`,
  'golive.previewResult':'Preview only. Nothing was clicked.','golive.previewNext':label=>`Next click: ${label}`,
  'golive.previewVariants':n=>`${n} variant${n===1?'':'s'} would be updated`,'golive.previewNothing':'Nothing to click right now.',
  'golive.stat.total':'Variants','golive.stat.ready':'Ready','golive.stat.failed':'Need attention','golive.stat.time':'Time',
  'golive.leftOpen':'Tabs that need attention were left open. Check the rows marked “Needs attention”.',
  'golive.log':n=>`Detailed log (${n} step${n===1?'':'s'})`,'golive.logEmpty':'No steps were taken.',
  'golive.copyLog':'Copy log','golive.copiedLog':'Copied','golive.copyFailed':error=>`Could not copy the log. Details: ${error}`,
  'guide.golive.step1.title':'Setup','guide.golive.step1.desc':'Install the extension once in your browser',
  'guide.golive.step2.title':'Go Live','guide.golive.step2.desc':'Pick a Master Canvas tab then run the automation.',
  'guide.golive.step3.title':'Done','guide.golive.step3.desc':'Wait for the automation to complete. If something goes wrong, copy log and report it to me.',
  'guide.golive.details':'Before you start\n• Log in to LearnCraft and open the Master Canvas of the course you want to "Go Live".\n\nWhile it runs\n• Each variant shows Queued, Working, Ready or Needs attention. A step can wait up to 60 seconds for LearnCraft to move on.\n• You may switch to other tabs, but do not click inside the Master or variant tabs yourself.\n• Stop ends the run after the click in progress. Nothing more is clicked.\n\nAfter the run\n• Variants that need attention are listed with the reason. Their tabs stay open so you can check them by hand.\n• Use Copy log to keep a record or to report a problem.',
};
export default en;

