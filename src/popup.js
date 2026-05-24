/**
 * moodleDownloader - a chrome extension for batch downloading Moodle resources 💾
 * Copyright (c) 2018 Harsil Patel
 * https://github.com/harsilspatel/MoodleDownloader
 */
let resourcesList = [];
let currentLang = "VI";

const TRANSLATIONS = {
    VI: {
        subtitle: "bởi Jack Nguyen & Harsil Patel",
        downloaderTab: "Trình tải",
        aboutTab: "Thông tin",
        dragHint: "Nhấp và kéo hoặc giữ phím ⌘/Ctrl để chọn nhiều tệp:",
        searchLabel: "tìm kiếm... (hỗ trợ regex)",
        organizeLabel: "Sắp xếp vào thư mục (thử nghiệm)",
        replaceFilenameLabel: "Làm sạch tên file",
        selectAllDocLabel: "Chọn tất cả tài liệu (docx, pdf, doc, txt)",
        downloadButton: "Tải xuống",
        logStart: "[Hệ thống] Đang khởi tạo BatchDownloader v2.1.0...",
        logScanning: "Đang quét trang web...",
        logErrorNoTab: "Lỗi: Không tìm thấy tab hoạt động.",
        logErrorBlock: "Lỗi: Trình quét không thể chạy trên trang này. (Các tiện ích mở rộng bị chặn trên trang cài đặt và hệ thống)",
        logNoFiles: "Không tìm thấy tệp nào có thể tải xuống trên trang này.",
        logFoundFiles: "Tìm thấy {count} tệp trên trang này.",
        logErrorProcess: "Lỗi: Không thể xử lý các tài liệu đã quét.",
        logSelectDocs: "Đã chọn tất cả tài liệu PDF, Word và Văn bản.",
        logDeselectDocs: "Đã bỏ chọn tất cả tài liệu.",
        logWarnSelect: "Cảnh báo: Vui lòng chọn ít nhất một tệp để tải xuống.",
        logDownloadingStart: "Bắt đầu tải xuống {count} tệp đã chọn...",
        logDownloadingFile: "[{index}/{count}] Đang tải: {name}",
        logFinished: "Đã kích hoạt thành công tất cả yêu cầu tải xuống.",
        feedbackPrompt: "Bạn vừa tải xuống tệp thứ 50 bằng công cụ này! 🎉 <br/> Hãy cân nhắc đánh giá tiện ích này để giúp các học viên khác dễ dàng tìm thấy.",
        feedbackNah: "Không!",
        feedbackSure: "Được chứ!",
        aboutTitle: "Giới thiệu BatchDownloader",
        aboutDesc: "<strong>BatchDownloader</strong> là một tiện ích mở rộng trình duyệt mạnh mẽ, dung lượng nhẹ được thiết kế để giúp học viên và các chuyên gia tải xuống hàng loạt tệp, tài liệu và tài nguyên từ cổng Moodle và các trang web chung chỉ bằng một cú nhấp chuột.",
        aboutProductInfo: "Thông tin sản phẩm",
        aboutAuthors: "Tác giả:",
        aboutVersion: "Phiên bản hiện tại:",
        aboutUpdated: "Cập nhật lần cuối:",
        aboutHowToUse: "Hướng dẫn sử dụng (Từng bước)",
        aboutStep1: "Mở khóa học của bạn trên <strong>Moodle</strong> hoặc truy cập <strong>bất kỳ trang web nào</strong> có liên kết tệp tin.",
        aboutStep2: "Nhấp vào biểu tượng <strong>BatchDownloader</strong> trên thanh công cụ của trình duyệt để mở cửa sổ.",
        aboutStep3: "Chọn các tệp cần tải từ danh sách. Sử dụng **thanh tìm kiếm** để lọc nhanh các mục, hoặc tích chọn **Select All Doc** để tự động chọn tất cả PDF, Word và văn bản.",
        aboutStep4: "Chọn các tùy chọn tải xuống theo ý muốn (ví dụ như sắp xếp tệp vào thư mục).",
        aboutStep5: "Nhấp **Download** và theo dõi tiến trình trong thời gian thực tại Status Log. Vui lòng giữ cửa sổ mở cho đến khi quá trình tải xuống bắt đầu!",
        aboutGuide: "Chức năng của Tab & Nút ấn",
        aboutGuideDownloader: "<strong>Tab Downloader:</strong> Bảng điều khiển chính để quét, lọc và tải xuống tệp tin.",
        aboutGuideAbout: "<strong>Tab About:</strong> Hiển thị hướng dẫn, nhật ký cập nhật và thông tin tác giả.",
        aboutGuideSearch: "<strong>Tìm kiếm (Regex):</strong> Tự động ẩn các tệp không khớp với chuỗi tìm kiếm hoặc biểu thức chính quy.",
        aboutGuideOrganize: "<strong>Sắp xếp vào thư mục:</strong> Gom nhóm các tệp tải xuống vào các thư mục con tương ứng với tên khóa học hoặc tiêu đề trang web.",
        aboutGuideReplace: "<strong>Làm sạch tên file:</strong> Chuyển đổi các chuỗi ký tự hash phức tạp của máy chủ thành tiêu đề khối Moodle rõ ràng.",
        aboutGuideSelectAll: "<strong>Chọn tất cả tài liệu:</strong> Chọn hoặc bỏ chọn nhanh tất cả các tệp `.docx`, `.pdf`, `.doc` và `.txt`.",
        aboutGuideLog: "<strong>Status Log:</strong> Nhật ký hiển thị các hành động hệ thống và trạng thái tải xuống theo thời gian thực.",
        aboutUpdates: "5 Phiên bản cập nhật gần nhất",
        aboutUpdate1: "<strong>v2.1.0 (2026-05-24):</strong> Thêm công tắc chuyển ngôn ngữ Việt - Anh, đồng bộ font 10pt toàn giao diện, đổi sang tông màu ấm dịu, thiết kế ô tìm kiếm dạng viên thuốc không đường gạch chân và sửa lỗi mã hóa tên file tiếng Việt có dấu dạng tổ hợp (NFC).",
        aboutUpdate2: "<strong>v2.0.0 (2026-05-24):</strong> Chuyển sang Manifest V3, đổi tên thành BatchDownloader, cập nhật thông tin tác giả, thêm giao diện tab, tích hợp Logbox thời gian thực, thêm nút chọn tất cả tài liệu và bổ sung cơ chế quét liên kết tài liệu trang thường.",
        aboutUpdate3: "<strong>v1.5.3:</strong> Sửa lỗi phân giải URL tải thư mục php Moodle.",
        aboutUpdate4: "<strong>v1.5.2:</strong> Xử lý bảng tài nguyên lồng nhau trong các phiên bản Moodle core mới hơn.",
        aboutUpdate5: "<strong>v1.5.1:</strong> Thêm các nút tùy biến tên tệp tin tải về."
    },
    EN: {
        subtitle: "by Jack Nguyen & Harsil Patel",
        downloaderTab: "Downloader",
        aboutTab: "About",
        dragHint: "Click and drag or hold ⌘/Ctrl key to select multiple files:",
        searchLabel: "search... (regex supported)",
        organizeLabel: "Organize into folder (experimental)",
        replaceFilenameLabel: "Clean file names",
        selectAllDocLabel: "Select All Doc (docx, pdf, doc, txt)",
        downloadButton: "Download",
        logStart: "[System] Initializing BatchDownloader v2.1.0...",
        logScanning: "Scanning webpage...",
        logErrorNoTab: "Error: No active tab found.",
        logErrorBlock: "Error: Scanner cannot run on this page. (Extensions are blocked on system/Chrome settings pages)",
        logNoFiles: "No downloadable files found on this page.",
        logFoundFiles: "Found {count} files on this page.",
        logErrorProcess: "Error: Failed to process scanned resources.",
        logSelectDocs: "Selected all PDF, Word, and Text documents.",
        logDeselectDocs: "Deselected all PDF, Word, and Text documents.",
        logWarnSelect: "Warning: Please select at least one file to download.",
        logDownloadingStart: "Starting download of {count} selected files...",
        logDownloadingFile: "[{index}/{count}] Downloading: {name}",
        logFinished: "Initiated all download requests successfully.",
        feedbackPrompt: "You just downloaded 50th file using this tool! 🎉 <br/> Consider rating this extension to help other students find it.",
        feedbackNah: "Nah!",
        feedbackSure: "Sure!",
        aboutTitle: "About BatchDownloader",
        aboutDesc: "<strong>BatchDownloader</strong> is a powerful, lightweight browser extension designed to help students and professionals batch-download files, documents, and resources from Moodle portals and generic webpages in a single click.",
        aboutProductInfo: "Product Information",
        aboutAuthors: "Authors:",
        aboutVersion: "Current Version:",
        aboutUpdated: "Last Updated:",
        aboutHowToUse: "How to Use (Step-by-Step)",
        aboutStep1: "Open your course on <strong>Moodle</strong> or navigate to <strong>any webpage</strong> that has file links.",
        aboutStep2: "Click the <strong>BatchDownloader</strong> icon in your browser toolbar to launch the popup.",
        aboutStep3: "Select target files from the list. Use the **search bar** to filter specific items instantly, or check **Select All Doc** to auto-select PDFs, Word documents, and text files.",
        aboutStep4: "Choose your preferences (such as organizing downloads into folders).",
        aboutStep5: "Click **Download** and watch the progress in real-time in the Status Log. Keep the popup open until all downloads begin!",
        aboutGuide: "Tab & Feature Guide",
        aboutGuideDownloader: "<strong>Downloader Tab:</strong> Core panel for scanning, filtering, and downloading.",
        aboutGuideAbout: "<strong>About Tab:</strong> Displays guides, release notes, and product credits.",
        aboutGuideSearch: "<strong>Search (Regex):</strong> Automatically hides option titles that do not match the search pattern.",
        aboutGuideOrganize: "<strong>Organize into folder:</strong> Groups downloaded files into nested subfolders matching the webpage title or Moodle course.",
        aboutGuideReplace: "<strong>Clean file names:</strong> Resolves messy server hashes into clean Moodle block names.",
        aboutGuideSelectAll: "<strong>Select All Doc:</strong> Toggles selection for all `.docx`, `.pdf`, `.doc`, and `.txt` files.",
        aboutGuideLog: "<strong>Status Log:</strong> Real-time monospaced logging box displaying system actions and download status.",
        aboutUpdates: "Latest 5 Updates",
        aboutUpdate1: "<strong>v2.1.0 (2026-05-24):</strong> Added Vietnamese-English bilingual toggle span, strict 10pt uniform font sizing, gentle warm terracotta/peach color theme, modern rounded capsule search bar (no outlines), and fixed percent-encoded Vietnamese file name accents using NFC Unicode composition.",
        aboutUpdate2: "<strong>v2.0.0 (2026-05-24):</strong> Migrated to Manifest V3, renamed extension to BatchDownloader, updated author credits, implemented tab layout, added real-time Status Logbox, and added generic webpage document link scanner fallback.",
        aboutUpdate3: "<strong>v1.5.3:</strong> Fixed folder downloading PHP URL resolution.",
        aboutUpdate4: "<strong>v1.5.2:</strong> Handled nested resource tables in newer Moodle core versions.",
        aboutUpdate5: "<strong>v1.5.1:</strong> Added filename customization preference switches."
    }
};

function logMessage(message) {
    const logBox = document.getElementById("logBox");
    if (!logBox) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const entry = document.createElement("div");
    entry.style.borderBottom = "1px dashed rgba(0,0,0,0.05)";
    entry.style.padding = "2px 0";
    entry.textContent = `[${time}] ${message}`;
    logBox.appendChild(entry);
    logBox.scrollTop = logBox.scrollHeight;
}

function setLanguage(lang) {
    currentLang = lang;
    chrome.storage.local.set({ language: lang });
    
    // Update language switcher UI highlights
    const langVI = document.getElementById("langVI");
    const langEN = document.getElementById("langEN");
    if (lang === "VI") {
        langVI.style.color = "#637b96";
        langVI.style.borderBottom = "2px solid #637b96";
        langEN.style.color = "#aaa";
        langEN.style.borderBottom = "none";
    } else {
        langEN.style.color = "#637b96";
        langEN.style.borderBottom = "2px solid #637b96";
        langVI.style.color = "#aaa";
        langVI.style.borderBottom = "none";
    }
    
    // Update elements
    const t = TRANSLATIONS[lang];
    document.getElementById("subtitle-text").textContent = t.subtitle;
    document.getElementById("downloader-tab-link").textContent = t.downloaderTab;
    document.getElementById("about-tab-link").textContent = t.aboutTab;
    document.getElementById("drag-hint").textContent = t.dragHint;
    document.getElementById("search-label").textContent = t.searchLabel;
    document.getElementById("organize-label").textContent = t.organizeLabel;
    document.getElementById("replaceFilename-label").textContent = t.replaceFilenameLabel;
    document.getElementById("selectAllDoc-label").textContent = t.selectAllDocLabel;
    document.getElementById("downloadResources").textContent = t.downloadButton;
    
    // Feedback section
    document.getElementById("feedbackPrompt").innerHTML = t.feedbackPrompt;
    document.getElementById("nah").textContent = t.feedbackNah;
    document.getElementById("sure").textContent = t.feedbackSure;
    
    // About panel elements
    document.getElementById("about-title").innerHTML = t.aboutTitle;
    document.getElementById("about-desc").innerHTML = t.aboutDesc;
    document.getElementById("about-prod-info").textContent = t.aboutProductInfo;
    document.getElementById("about-authors-lbl").textContent = t.aboutAuthors;
    document.getElementById("about-version-lbl").textContent = t.aboutVersion;
    document.getElementById("about-updated-lbl").textContent = t.aboutUpdated;
    document.getElementById("about-how-to-use").textContent = t.aboutHowToUse;
    
    // Steps
    document.getElementById("about-step1").innerHTML = t.aboutStep1;
    document.getElementById("about-step2").innerHTML = t.aboutStep2;
    document.getElementById("about-step3").innerHTML = t.aboutStep3;
    document.getElementById("about-step4").innerHTML = t.aboutStep4;
    document.getElementById("about-step5").innerHTML = t.aboutStep5;
    
    // Guides
    document.getElementById("about-guide-title").textContent = t.aboutGuide;
    document.getElementById("about-guide-dl").innerHTML = t.aboutGuideDownloader;
    document.getElementById("about-guide-ab").innerHTML = t.aboutGuideAbout;
    document.getElementById("about-guide-sh").innerHTML = t.aboutGuideSearch;
    document.getElementById("about-guide-og").innerHTML = t.aboutGuideOrganize;
    document.getElementById("about-guide-rp").innerHTML = t.aboutGuideReplace;
    document.getElementById("about-guide-sa").innerHTML = t.aboutGuideSelectAll;
    document.getElementById("about-guide-lg").innerHTML = t.aboutGuideLog;
    
    // Updates
    document.getElementById("about-updates-title").textContent = t.aboutUpdates;
    document.getElementById("about-up1").innerHTML = t.aboutUpdate1;
    document.getElementById("about-up2").innerHTML = t.aboutUpdate2;
    document.getElementById("about-up3").innerHTML = t.aboutUpdate3;
    document.getElementById("about-up4").innerHTML = t.aboutUpdate4;
    document.getElementById("about-up5").innerHTML = t.aboutUpdate5;

    // Initial message in logbox
    const initLogMsg = document.getElementById("log-initial-msg");
    if (initLogMsg) {
        initLogMsg.textContent = t.logStart;
    }
}

function main() {
    // Language Toggle Click Listeners
    document.getElementById("langVI").addEventListener("click", () => {
        setLanguage("VI");
    });
    document.getElementById("langEN").addEventListener("click", () => {
        setLanguage("EN");
    });

    // Load language from storage or default to VI
    chrome.storage.local.get(["language"], result => {
        const lang = result.language ? result.language : "VI";
        setLanguage(lang);
        
        // executing background.js to populate the select form
        logMessage(TRANSLATIONS[currentLang].logScanning);
        chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
            const activeTab = tabs[0];
            if (!activeTab) {
                logMessage(TRANSLATIONS[currentLang].logErrorNoTab);
                return;
            }

            chrome.scripting.executeScript({
                target: { tabId: activeTab.id },
                files: ["src/background.js"]
            }, result => {
                if (chrome.runtime.lastError || !result || !result[0]) {
                    logMessage(TRANSLATIONS[currentLang].logErrorBlock);
                    return;
                }

                try {
                    const resourceSelector = document.getElementById(
                        "resourceSelector"
                    );
                    const resources = result[0].result;
                    resourcesList = [...resources];
                    
                    if (resources.length === 0) {
                        logMessage(TRANSLATIONS[currentLang].logNoFiles);
                    } else {
                        logMessage(TRANSLATIONS[currentLang].logFoundFiles.replace("{count}", resources.length));
                    }

                    resources.forEach((resource, index) => {
                        const resourceOption = document.createElement("option");

                        // creating option element such that the text will be
                        // the resource name and the option value its index in the array.
                        resourceOption.value = index.toString();
                        resourceOption.title = resource.name;
                        resourceOption.innerHTML = resource.name;
                        resourceSelector.appendChild(resourceOption);
                    });
                } catch (error) {
                    console.log(error);
                    logMessage(TRANSLATIONS[currentLang].logErrorProcess);
                }
            });
        });
    });

    // downloadResources on button press
    const button = document.getElementById("downloadResources");
    button.addEventListener("click", () => {
        downloadResources();
    });

    // filter resources on input
    const searchField = document.getElementById("search");
    searchField.addEventListener("input", () => {
        filterOptions();
    });

    // select all docx, pdf, doc, txt resources on checkbox change
    const selectAllDocCheckbox = document.getElementById("selectAllDoc");
    selectAllDocCheckbox.addEventListener("change", () => {
        const isChecked = selectAllDocCheckbox.checked;
        const resourceSelector = document.getElementById("resourceSelector");
        const options = resourceSelector.options;

        resourcesList.forEach((resource, index) => {
            const name = resource.name.toLowerCase();
            const url = (resource.downloadOptions && resource.downloadOptions.url || "").toLowerCase();
            
            const isDoc = name.endsWith(".pdf") || name.endsWith(".doc") || name.endsWith(".docx") || name.endsWith(".txt") ||
                          url.endsWith(".pdf") || url.endsWith(".doc") || url.endsWith(".docx") || url.endsWith(".txt");
            
            if (isDoc && options[index]) {
                options[index].selected = isChecked;
            }
        });
        
        logMessage(isChecked ? TRANSLATIONS[currentLang].logSelectDocs : TRANSLATIONS[currentLang].logDeselectDocs);
    });

    initStorage();
}

function initStorage() {
    chrome.storage.sync.get(["downloads", "alreadyRequested"], result => {
        const downloads = result.downloads ? result.downloads : 0;
        const alreadyRequested = result.alreadyRequested
            ? result.alreadyRequested
            : false;
        chrome.storage.sync.set(
            { downloads: downloads, alreadyRequested: alreadyRequested },
            function() {
                console.log("initialised storage variables");
            }
        );
    });
}

function requestFeedback() {
    chrome.storage.sync.get(["downloads", "alreadyRequested"], result => {
        console.log("inside requestFeedback");
        if (result.downloads >= 50 && result.alreadyRequested == false) {
            console.log("attaching ");
            const nah = document.getElementById("nah");
            const sure = document.getElementById("sure");
            const feedbackDiv = document.getElementById("feedbackDiv");
            const feedbackPrompt = document.getElementById("feedbackPrompt");
            feedbackDiv.removeAttribute("hidden");

            nah.addEventListener("click", () => {
                chrome.storage.sync.set({ alreadyRequested: true }, function() {
                    console.log("alreadyRequested is set to " + true);
                });
                nah.setAttribute("hidden", "hidden");
                sure.setAttribute("hidden", "hidden");
                feedbackPrompt.innerHTML = "";
                setTimeout(() => {
                    feedbackDiv.setAttribute("hidden", "hidden");
                }, 2000);
            });

            sure.addEventListener("click", () => {
                chrome.storage.sync.set({ alreadyRequested: true }, function() {
                    console.log("alreadyRequested is set to " + true);
                });
                nah.setAttribute("hidden", "hidden");
                sure.setAttribute("hidden", "hidden");
                feedbackPrompt.innerHTML = TRANSLATIONS[currentLang].subtitle.includes("Nguyen") ? "You're a very considerate human! 💝" : "Cảm ơn tấm lòng tốt bụng của bạn! 💝";
                setTimeout(() => {
                    feedbackDiv.setAttribute("hidden", "hidden");
                    chrome.tabs.create({
                        url:
                            "https://chrome.google.com/webstore/detail/moodle-downloader/ohhocacnnfaiphiahofcnfakdcfldbnh"
                    });
                }, 2000);
            });
        }
    });
}

function filterOptions() {
    const searchField = document.getElementById("search");
    const query = searchField.value.toLowerCase();
    const regex = new RegExp(query, "i");
    const options = document.getElementById("resourceSelector").options;

    resourcesList.forEach((resource, index) => {
        if (resource.name.match(regex)) {
            options[index].removeAttribute("hidden");
        } else {
            options[index].setAttribute("hidden", "hidden");
            options[index].selected = false;
        }
    });
}

function updateDownloads(newDownloads) {
    chrome.storage.sync.get(["downloads"], result => {
        const value = result.downloads ? result.downloads : 0;
        console.log("Value currently is " + value);
        const newValue = value + newDownloads;
        console.log(typeof value);
        chrome.storage.sync.set({ downloads: newValue }, function() {
            console.log("Value is set to " + newValue);
        });
    });
}

let organizeChecked = false;
let replaceFilename = false;

function sanitiseFilename(filename) {
    try {
        filename = decodeURIComponent(filename).normalize("NFC");
    } catch (e) {
        try {
            filename = decodeURI(filename).normalize("NFC");
        } catch (err) {}
    }
    return filename.replace(/[\\/:*?"<>|]/g, "-");
}

function suggestFilename(downloadItem, suggest) {
    const item = resourcesList.filter(
        r => r.downloadOptions.url == downloadItem.url
    )[0];
    let filename = downloadItem.filename;

    // Decode and normalize percent-encoded Unicode characters (like Vietnamese combining diacritics)
    try {
        filename = decodeURIComponent(filename).normalize("NFC");
    } catch (e) {
        try {
            filename = decodeURI(filename).normalize("NFC");
        } catch (err) {}
    }

    const sanitisedItemName = sanitiseFilename(item.name);

    if (item.type === "URL") {
        // The filename should be some arbitrary Blob UUID.
        // We should always replace it with the item's name.
        filename = sanitisedItemName + ".url";
    } else if (item.type === "Page") {
        filename = sanitisedItemName + ".html";
    }

    if (replaceFilename) {
        const lastDot = filename.lastIndexOf(".");
        const extension = lastDot === -1 ? "" : filename.slice(lastDot);
        filename = sanitisedItemName + extension;
    }

    if (organizeChecked) {
        suggest({
            filename:
                sanitiseFilename(item.course) +
                "/" +
                (item.section && sanitiseFilename(item.section) + "/") +
                filename
        });
    } else {
        suggest({ filename });
    }
}

function downloadResources() {
    const INTERVAL = 500;
    const footer = document.getElementById("footer");
    const button = document.getElementById("downloadResources");
    const resourceSelector = document.getElementById("resourceSelector");
    const selectedOptions = Array.from(resourceSelector.selectedOptions);
    
    if (selectedOptions.length === 0) {
        logMessage(TRANSLATIONS[currentLang].logWarnSelect);
        return;
    }

    organizeChecked = document.getElementById("organize").checked;
    replaceFilename = document.getElementById("replaceFilename").checked;
    const hasDownloadsListener = chrome.downloads.onDeterminingFilename.hasListener(
        suggestFilename
    );

    // add listener to organize files
    if (!hasDownloadsListener)
        chrome.downloads.onDeterminingFilename.addListener(suggestFilename);

    // hiding the button and showing warning text
    button.setAttribute("hidden", "hidden");
    const warning = document.createElement("small");
    warning.style.color = "red";
    warning.innerHTML = currentLang === "VI" 
        ? "Vui lòng giữ cửa sổ mở cho đến khi quá trình tải xuống bắt đầu..." 
        : "Please keep this window open until downloads start...";
    footer.appendChild(warning);

    logMessage(TRANSLATIONS[currentLang].logDownloadingStart.replace("{count}", selectedOptions.length));

    // updating stats
    updateDownloads(selectedOptions.length);

    // showing the button and removing the text and requesting for feedback
    setTimeout(() => {
        footer.removeChild(warning);
        button.removeAttribute("hidden");
        requestFeedback();
        logMessage(TRANSLATIONS[currentLang].logFinished);
    }, (selectedOptions.length + 4) * INTERVAL);

    selectedOptions.forEach((option, index) => {
        const resourceIndex = Number(option.value);
        const resource = resourcesList[resourceIndex];
        
        logMessage(TRANSLATIONS[currentLang].logDownloadingFile
            .replace("{index}", index + 1)
            .replace("{count}", selectedOptions.length)
            .replace("{name}", resource.name));

        if (resource.type === "URL") {
            // We need to get the URL of the redirect and create a blob for it.
            fetch(resource.downloadOptions.url, { method: "HEAD" }).then(
                req => {
                    const blob = new Blob(
                        [`[InternetShortcut]\nURL=${req.url}\n`],
                        { type: "text/plain" }
                    );
                    const blobUrl = URL.createObjectURL(blob);
                    const newOptions = {
                        url: blobUrl
                    };
                    resource.downloadOptions = newOptions;
                    setTimeout(() => {
                        chrome.downloads.download(newOptions);
                    }, index * INTERVAL);
                }
            );
        } else if (resource.type === "Page") {
            fetch(resource.downloadOptions.url)
                .then(req => {
                    return req.text();
                })
                .then(text => {
                    // We want to grab "[role='main']" from the text and save that
                    // as an HTML file.
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(text, "text/html");
                    const toSave = doc.querySelector("[role='main']").outerHTML;
                    const blob = new Blob([toSave], { type: "text/html" });
                    const blobUrl = URL.createObjectURL(blob);
                    const newOptions = {
                        url: blobUrl
                    };
                    resource.downloadOptions = newOptions;
                    setTimeout(() => {
                        chrome.downloads.download(newOptions);
                    }, index * INTERVAL);
                });
        } else {
            setTimeout(() => {
                chrome.downloads.download(resource.downloadOptions);
            }, index * INTERVAL);
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    main();
});
