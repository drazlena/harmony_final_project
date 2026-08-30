import { createI18n } from 'vue-i18n'

const messages = {
  he: {
    dashboard: 'לוח בקרה',
    profile: 'פרופיל',
    save: 'שמור',
    cancel: 'ביטול',
    logout: 'התנתקות',
    adminPanel: 'פאנל ניהול',
    events: 'אירועים',
    privacyPolicy: 'מדיניות פרטיות',
    termsOfUse: 'תנאי שימוש',
  save: 'שמור',
  cancel: 'ביטול',
  logout: 'התנתקות',

    totalParticipants: 'סה״כ משתתפים',
  uniqueParticipants: 'משתתפים ייחודיים',
  totalEvents: 'סה״כ אירועים',
  arrivalRate: 'שיעור הגעה',

  exportPdf: 'ייצוא PDF',
  allEvents: 'כל האירועים',

  liveUpdates: 'עדכונים חיים',
  lastUpdated: 'עודכן לאחרונה',

  dashboardSubtitle: 'הצגת סטטיסטיקות כלליות של המערכת או בדיקת אירוע ספציפי.',
allEvents: 'כל האירועים',
exportPdf: 'ייצוא PDF',
liveUpdates: '● עדכונים חיים',
paused: '● מושהה',
lastUpdated: 'עודכן לאחרונה',
totalParticipants: 'סה״כ משתתפים',
uniqueParticipants: 'משתתפים ייחודיים',
averagePerActiveEvent: 'ממוצע לאירוע פעיל',
eventsWithParticipants: 'אירועים עם משתתפים',
totalEvents: 'סה״כ אירועים',
arrivalRate: 'שיעור הגעה',
engagementBreakdown: 'פירוט מעורבות',
activeUsers: 'משתמשים פעילים',
saved: 'נשמרו',
met: 'נפגשו',
skipped: 'דולגו',
draft: 'טיוטה',
ready: 'מוכן',
archived: 'בארכיון',
eventDashboard: 'לוח בקרה לאירוע',
eventAnalyticsOverview: 'סקירת אנליטיקות לאירוע',


totalParticipantsTooltip:
  'מספר המשתתפים הכולל בכל האירועים.',

uniqueParticipantsTooltip:
  'כל משתתף נספר פעם אחת בלבד גם אם השתתף במספר אירועים.',

averagePerActiveEventTooltip:
  'ממוצע המשתתפים באירועים המכילים לפחות משתתף אחד.',

eventsWithParticipantsTooltip:
  'מספר האירועים המכילים לפחות משתתף אחד.',

arrivalRateTooltip:
  'אחוז המשתתפים שהגיעו והפכו לפעילים במערכת.',

engagementBreakdownTooltip:
  'ממוצע הפעולות שביצעו משתמשים פעילים במערכת.',

activeUsersTooltip:
  'אחוז המשתתפים שביצעו לפחות פעולה אחת.',
  draftTooltip: 'טרם נוצרו התאמות לאירוע.',
readyTooltip: 'האירוע מוכן למשתתפים ופתוח להרשמה.',
archivedTooltip: 'האירוע הסתיים ואינו פעיל עוד.',

eventsPageTitle: 'ניהול אירועים',
eventsPageSubtitle: 'ניהול כל האירועים במערכת',

newEvent: 'אירוע חדש',

searchEvents: 'חיפוש אירועים...',
allStatuses: 'כל הסטטוסים',

newest: 'החדשים ביותר',
oldest: 'הישנים ביותר',
editParticipant: 'עריכת משתתף',
saving: 'שומר...',
date: 'תאריך',
location: 'מיקום',
status: 'סטטוס',

draft: 'טיוטה',
ready: 'מוכן',
archived: 'בארכיון',


newest: 'החדשים ביותר',
oldest: 'הישנים ביותר',
name_asc: 'שם א-ת',
name_desc: 'שם ת-א',
noEventsYet: 'עדיין אין אירועים',
createFirstEvent: 'צרי את האירוע הראשון שלך',
date: 'תאריך',
location: 'מיקום',
status: 'סטטוס',
description: 'תיאור',
arabic: 'ערבית',
english: 'אנגלית',
hebrew: 'עברית',
createEvent: 'צור אירוע',
supportedLanguages: 'שפות נתמכות',
eventName: 'שם האירוע',

backToEvents: 'חזרה לאירועים',
eventDetails: 'פרטי אירוע',
eventDetailsSubtitle: 'ניהול האירוע וצפייה בפרטיו',

loadingEvent: 'טוען אירוע...',

eventName: 'שם האירוע',

editEvent: 'עריכת אירוע',
generateQrCode: 'יצירת קוד QR לרישום משתתפים',
deleteEventTooltip: 'מחיקת האירוע וכל הנתונים המשויכים',

save: 'שמור',
cancel: 'ביטול',

date: 'תאריך',
location: 'מיקום',
status: 'סטטוס',
description: 'תיאור',
languages: 'שפות',
supportedLanguages: 'שפות נתמכות',

deleteEvent: 'מחיקת אירוע',
deleteEventConfirm: 'האם למחוק את האירוע? פעולה זו אינה ניתנת לביטול.',

delete: 'מחק',

draft: 'טיוטה',
ready: 'מוכן',
archived: 'בארכיון',

hebrew: 'עברית',
english: 'אנגלית',
arabic: 'ערבית',

eventDescription: 'תיאור האירוע',
deleteParticipantsFile: 'מחיקת קובץ משתתפים',
deleteParticipantsFileConfirm:
  'האם למחוק את קובץ המשתתפים ואת כל הנתונים שיובאו ממנו?',

replaceParticipantsFile: 'החלפת קובץ משתתפים',
replaceParticipantsFileConfirm:
  'החלפת הקובץ תמחק את הנתונים הקיימים ותאפשר העלאת קובץ חדש.',

replace: 'החלף',

processedParticipantsPreview: 'תצוגה מקדימה של המשתתפים',
processedParticipantsPreviewConfirm:
  'להלן מספר משתתפים כפי שעובדו מהקובץ.',

noPreviewData: 'אין נתונים להצגה',

close: 'סגור',

participantRecalculationRequired:
  'נדרש חישוב מחדש למשתתף',

recalculating: 'מחשב מחדש...',
recalculateNow: 'חשב מחדש עכשיו',

participantsFileProcessedSuccessfully:
  'קובץ המשתתפים עובד בהצלחה',

failedToProcessParticipantsFile:
  'נכשל עיבוד קובץ המשתתפים',

participantsFileDeletedSuccessfully:
  'קובץ המשתתפים נמחק בהצלחה',

failedToDeleteParticipantsFile:
  'נכשלה מחיקת קובץ המשתתפים',

participantUpdated:
  'המשתתף עודכן בהצלחה',

participantDeleted:
  'המשתתף נמחק בהצלחה',

participantCreated:
  'המשתתף נוצר בהצלחה',

failedToUpdateParticipant:
  'נכשל עדכון המשתתף',

failedToDeleteParticipant:
  'נכשלה מחיקת המשתתף',

failedToCreateParticipant:
  'נכשל יצירת המשתתף',

matchGenerationStartedSuccessfully:
  'יצירת ההתאמות החלה בהצלחה',

failedToStartMatchGeneration:
  'נכשלה התחלת יצירת ההתאמות',

participantRecalculationCompleted:
  'חישוב ההתאמות עבור {name} הושלם',

failedToRecalculateParticipantMatches:
  'נכשל חישוב מחדש של ההתאמות',

noOriginalFileAvailable:
  'אין קובץ מקורי זמין',

failedToDownloadOriginalFile:
  'נכשלה הורדת הקובץ המקורי',

noParticipantsAvailableToExport:
  'אין משתתפים לייצוא',

participantsExportedSuccessfully:
  'המשתתפים יוצאו בהצלחה',

failedToExportParticipants:
  'נכשל ייצוא המשתתפים',

  participantsDataFile: 'קובץ נתוני משתתפים',
participantsWorkflowSubtitle: 'העלאה, עיבוד, צפייה במשתתפים ויצירת התאמות',

downloadOriginalFile: 'הורדת הקובץ המקורי',
replaceParticipantsFileTooltip: 'החלפת קובץ המשתתפים הנוכחי',
deleteParticipantsFileTooltip: 'מחיקת קובץ המשתתפים וכל הנתונים המעובדים',

uploading: 'מעלה...',
uploaded: 'הועלה',
upload: 'העלה',

processing: 'מעבד...',
processed: 'עובד',
process: 'עבד',

loading: 'טוען...',
view: 'צפה',

generating: 'מייצר...',
generated: 'נוצר',
generateMatches: 'יצירת התאמות',

loadingParticipants: 'טוען משתתפים...',
viewParticipants: 'צפייה במשתתפים',
exportParticipants: 'ייצוא משתתפים',

fileInfo: 'פרטי קובץ',
currentFile: 'קובץ נוכחי',
uploadedAt: 'הועלה בתאריך',
size: 'גודל',

processingStatus: 'סטטוס עיבוד',
importStatus: 'סטטוס ייבוא',
matchingStatus: 'סטטוס התאמות',

totalRows: 'סה״כ שורות',
processedRows: 'שורות שעובדו',
failedRows: 'שורות שנכשלו',

notStarted: 'לא התחיל',
pending: 'ממתין',
completed: 'הושלם',
failed: 'נכשל',

noParticipantsFileUploaded: 'טרם הועלה קובץ משתתפים',
uploadParticipantsFileFirst: 'התחילי בהעלאת קובץ CSV או Excel של משתתפים',

participantsFileTooltipIntro: 'יש להעלות קובץ Excel (.xlsx) או CSV המכיל נתוני משתתפים.',
participantsFileTooltipColumns: 'שמות העמודות חייבים להתאים לשדות הנדרשים:',
name: 'שם',
phoneNumber: 'מספר טלפון',
jobTitle: 'תפקיד',
academicResume: 'רקע אקדמי',
professionalResume: 'רקע מקצועי',
personalResume: 'רקע אישי',
iWantToMeet: 'אני רוצה לפגוש',
photoUrl: 'קישור לתמונה',
linkedIn: 'LinkedIn',
workflow: 'תהליך עבודה',
uploadFile: 'העלאת קובץ',
processFile: 'עיבוד קובץ',
generateBeforeProcessNotPossible: 'לא ניתן ליצור התאמות לפני עיבוד הקובץ.',
participants: 'משתתפים',
participantsModalSubtitle: 'צפייה במשתתפים שעובדו עבור אירוע זה. ניתן לערוך, להוסיף או להסיר משתתפים מהאירוע.',
addParticipant: 'הוסף משתתף',
searchParticipantsPlaceholder: 'חיפוש משתתפים לפי שם, טלפון, תפקיד, קורות חיים או העדפת מפגש',
noParticipantsAvailable: 'אין עדיין משתתפים. העלי ועבדי קובץ או הוסיפי משתתפים ידנית.',
noParticipantsMatchSearch: 'אין משתתפים שמתאימים לחיפוש.',
linkedInUrl: 'קישור LinkedIn',
actions: 'פעולות',
openPhoto: 'פתח תמונה',
openLinkedInProfile: 'פתח פרופיל LinkedIn',
edit: 'ערוך',


createEventQr: 'יצירת QR לאירוע',
copyLink: 'העתק קישור',
downloadQr: 'הורד QR',

eventAnalytics: 'אנליטיקות אירוע',
eventAnalyticsSubtitle: 'סקירת נתוני האירוע',
loadingAnalytics: 'טוען אנליטיקות...',
noAnalyticsAvailable: 'עדיין אין נתוני אנליטיקה',
arrivedParticipants: 'משתתפים שהגיעו',
averagePerArrivedParticipant: 'ממוצע למשתתף שהגיע',
totalInteractions: 'סה״כ אינטראקציות',
total: 'סה״כ',
ofArrivedParticipants: 'מהמשתתפים שהגיעו',
participantsTooltip: 'מספר המשתתפים הכולל שיובאו לאירוע.',
arrivedParticipantsTooltip: 'משתתפים שהגיעו לאירוע והפכו לפעילים במערכת.',
averagePerParticipantTooltip: 'המדדים מחושבים כממוצע לכל משתתף שהגיע.',
totalInteractionsTooltip: 'סה״כ פעולות שבוצעו במהלך האירוע, כולל שמירה, פגישה ודילוג.',

deleteParticipant: 'מחיקת משתתף',
deleteParticipantConfirm: 'האם למחוק את',
thisParticipant: 'המשתתף הזה',
deleteParticipantWarning: 'פעולה זו אינה ניתנת לביטול.',
deleting: 'מוחק...',
myProfile: 'הפרופיל שלי',
email: 'אימייל',
organization: 'ארגון',
phone: 'טלפון',
bio: 'ביוגרפיה',
editProfile: 'עריכת פרופיל',
deleteMyData: 'מחיקת הנתונים שלי',
optional: 'אופציונלי',

deleteProfileData: 'מחיקת נתוני פרופיל',
deleteProfileDataConfirm:
  'האם למחוק את נתוני הפרופיל שלך? פעולה זו אינה ניתנת לביטול.',

failedToDeleteProfile: 'נכשלה מחיקת הפרופיל',
nameRequired: 'שם הוא שדה חובה',
phoneRequired: 'מספר טלפון הוא שדה חובה',
jobTitleRequired: 'תפקיד הוא שדה חובה',
professionalResumeRequired: 'רקע מקצועי הוא שדה חובה',
academicResumeRequired: 'רקע אקדמי הוא שדה חובה',
personalResumeRequired: 'רקע אישי הוא שדה חובה',
fieldRequired: 'שדה חובה',
fillRequiredFields: 'יש למלא את כל שדות החובה לפני השמירה',
draftDescription: ' – טרם נוצרו התאמות.',
readyDescription: ' – האירוע מוכן למשתתפים.',
archivedDescription: ' – האירוע סגור ואינו פעיל.',

participantRecalcMessage:
  'המשתתף/ת {name} {action} לאחר שחישוב ההתאמות של האירוע הושלם. לכן צריך לחשב מחדש את ההתאמות.',
added: 'נוסף/ה',
updated: 'עודכן/ה',
thisParticipant: 'משתתף זה',

participantRecalcStatusMessage:
  'המשתתף/ת {action} לאחר שחישוב ההתאמות של האירוע הושלם.',

added: 'נוסף/ה',
updated: 'עודכן/ה',
  },
  en: {
    dashboard: 'Dashboard',
    profile: 'Profile',
    save: 'Save',
    cancel: 'Cancel',
    logout: 'Logout',
    adminPanel: 'Admin Panel',
    dashboard: 'Dashboard',
    events: 'Events',
    profile: 'Profile',
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    save: 'Save',
    cancel: 'Cancel',
    logout: 'Logout',

     totalParticipants: 'Total Participants',
  uniqueParticipants: 'Unique Participants',
  totalEvents: 'Total Events',
  arrivalRate: 'Arrival Rate',

  exportPdf: 'Export PDF',
  allEvents: 'All Events',

  liveUpdates: 'Live Updates',
  lastUpdated: 'Last Updated',

  dashboardSubtitle: 'View overall admin statistics or inspect a specific event.',
allEvents: 'All Events',
exportPdf: 'Export PDF',
liveUpdates: '● Live updates',
paused: '● Paused',
lastUpdated: 'Last updated',
totalParticipants: 'Total Participants',
uniqueParticipants: 'Unique Participants',
averagePerActiveEvent: 'Average Per Active Event',
eventsWithParticipants: 'Events With Participants',
totalEvents: 'Total Events',
arrivalRate: 'Arrival Rate',
engagementBreakdown: 'Engagement Breakdown',
activeUsers: 'Active Users',
saved: 'Saved',
met: 'Met',
skipped: 'Skipped',
draft: 'Draft',
ready: 'Ready',
archived: 'Archived',
eventDashboard: 'Event Dashboard',
eventAnalyticsOverview: 'Event Analytics Overview',

totalParticipantsTooltip:
  'Total number of participants across all events.',

uniqueParticipantsTooltip:
  'Counts each participant only once even if they joined multiple events.',

averagePerActiveEventTooltip:
  'Average number of participants in events that contain at least one participant.',

eventsWithParticipantsTooltip:
  'Number of events that have at least one participant.',

arrivalRateTooltip:
  'Percentage of participants who arrived and became active on the platform.',

engagementBreakdownTooltip:
  'Average interactions performed by active online users.',

activeUsersTooltip:
  'Percentage of participants who performed at least one interaction.',
  draftTooltip: 'Matches have not been generated yet.',
readyTooltip: 'The event is ready for participants to access and register.',
archivedTooltip: 'The event is closed and no longer active.',

eventsPageTitle: 'Admin Events',
eventsPageSubtitle: 'Manage all events in the system',

newEvent: 'New Event',

searchEvents: 'Search events...',
allStatuses: 'All statuses',

newest: 'Newest',
oldest: 'Oldest',

date: 'Date',
location: 'Location',
status: 'Status',
draft: 'Draft',
ready: 'Ready',
archived: 'Archived',   
newest: 'Newest',
oldest: 'Oldest',
name_asc: 'Name A-Z',
name_desc: 'Name Z-A',

noEventsYet: 'No events yet',
createFirstEvent: 'Create your first event',
date: 'Date',
location: 'Location',
status: 'Status',
description: 'Description', 
arabic: 'Arabic',
english: 'English',
hebrew: 'Hebrew',
createEvent: 'Create Event',
supportedLanguages: 'Supported Languages',
eventName: 'Event Name',

backToEvents: 'Back to Events',
eventDetails: 'Event Details',
eventDetailsSubtitle: 'Manage this event and view its details.',

loadingEvent: 'Loading event...',

eventName: 'Event Name',

editEvent: 'Edit Event',
generateQrCode: 'Generate QR Code',
deleteEventTooltip: 'Delete this event and all associated data',

save: 'Save',
cancel: 'Cancel',

date: 'Date',
location: 'Location',
status: 'Status',
description: 'Description',
languages: 'Languages',
supportedLanguages: 'Supported Languages',

deleteEvent: 'Delete Event',
deleteEventConfirm:
  'Are you sure you want to delete this event? This action cannot be undone.',

delete: 'Delete',

draft: 'Draft',
ready: 'Ready',
archived: 'Archived',

hebrew: 'Hebrew',
english: 'English',
arabic: 'Arabic',

eventDescription: 'Event Description',
deleteParticipantsFile: 'Delete Participants File',
deleteParticipantsFileConfirm: 'Are you sure you want to delete the participants file and its imported data?',

replaceParticipantsFile: 'Replace Participants File',
replaceParticipantsFileConfirm: 'Replacing the file will remove the existing imported data.',

replace: 'Replace',

processedParticipantsPreview: 'Processed Participants Preview',
processedParticipantsPreviewConfirm: 'Below is a preview of processed participants.',

noPreviewData: 'No preview data available',

close: 'Close',

participantRecalculationRequired: 'Participant Recalculation Required',

recalculating: 'Recalculating...',
recalculateNow: 'Recalculate Now',

participantsFileProcessedSuccessfully: 'Participants file processed successfully',
failedToProcessParticipantsFile: 'Failed to process participants file',

participantsFileDeletedSuccessfully: 'Participants file deleted successfully',
failedToDeleteParticipantsFile: 'Failed to delete participants file',

participantUpdated: 'Participant updated successfully',
participantDeleted: 'Participant deleted successfully',
participantCreated: 'Participant created successfully',

failedToUpdateParticipant: 'Failed to update participant',
failedToDeleteParticipant: 'Failed to delete participant',
failedToCreateParticipant: 'Failed to create participant',
editParticipant: 'Edit Participant',
saving: 'Saving...',
matchGenerationStartedSuccessfully: 'Match generation started successfully',
failedToStartMatchGeneration: 'Failed to start match generation',

participantRecalculationCompleted:
  'Match recalculation completed for {name}',

failedToRecalculateParticipantMatches:
  'Failed to recalculate participant matches',

noOriginalFileAvailable:
  'No original file available',

failedToDownloadOriginalFile:
  'Failed to download original file',

noParticipantsAvailableToExport:
  'No participants available to export',

participantsExportedSuccessfully:
  'Participants exported successfully',

failedToExportParticipants:
  'Failed to export participants',
  participantsDataFile: 'Participants Data File',
participantsWorkflowSubtitle: 'Upload, process, review participants, and generate matches',

downloadOriginalFile: 'Download original file',
replaceParticipantsFileTooltip: 'Replace the current participants file',
deleteParticipantsFileTooltip: 'Delete the participants file and all processed data',

uploading: 'Uploading...',
uploaded: 'Uploaded',
upload: 'Upload',

processing: 'Processing...',
processed: 'Processed',
process: 'Process',

loading: 'Loading...',
view: 'View',

generating: 'Generating...',
generated: 'Generated',
generateMatches: 'Generate Matches',

loadingParticipants: 'Loading participants...',
viewParticipants: 'View Participants',
exportParticipants: 'Export Participants',

fileInfo: 'File Info',
currentFile: 'Current file',
uploadedAt: 'Uploaded at',
size: 'Size',

processingStatus: 'Processing Status',
importStatus: 'Import Status',
matchingStatus: 'Matching Status',

totalRows: 'Total rows',
processedRows: 'Processed rows',
failedRows: 'Failed rows',

notStarted: 'Not Started',
pending: 'Pending',
completed: 'Completed',
failed: 'Failed',

noParticipantsFileUploaded: 'No participants file uploaded yet',
uploadParticipantsFileFirst: 'Start by uploading a CSV or Excel participants file',

participantsFileTooltipIntro: 'Upload an Excel (.xlsx) or CSV file containing participant data.',
participantsFileTooltipColumns: 'Column names must match the required field names:',
name: 'Name',
phoneNumber: 'Phone Number',
jobTitle: 'Job Title',
academicResume: 'Academic Resume',
professionalResume: 'Professional Resume',
personalResume: 'Personal Resume',
iWantToMeet: 'I Want to Meet',
photoUrl: 'Photo URL',
linkedIn: 'LinkedIn',
workflow: 'Workflow',
uploadFile: 'Upload File',
processFile: 'Process File',
generateBeforeProcessNotPossible: 'Generating matches before processing the file is not possible.',

participants: 'Participants',
participantsModalSubtitle: 'View processed participants for this event. You can edit, add, or remove participants from the event.',
addParticipant: 'Add Participant',
searchParticipantsPlaceholder: 'Search participants by name, phone, job title, resume text, or meeting preference',
noParticipantsAvailable: 'No participants available yet. Upload and process a file or add participants manually.',
noParticipantsMatchSearch: 'No participants match your search.',
linkedInUrl: 'LinkedIn URL',
actions: 'Actions',
openPhoto: 'Open Photo',
openLinkedInProfile: 'Open LinkedIn Profile',
edit: 'Edit',

createEventQr: 'Create Event QR',
copyLink: 'Copy Link',
downloadQr: 'Download QR',

eventAnalytics: 'Event Analytics',
eventAnalyticsSubtitle: 'Analytics overview for this event',
loadingAnalytics: 'Loading analytics...',
noAnalyticsAvailable: 'No analytics available yet',
arrivedParticipants: 'Arrived Participants',
averagePerArrivedParticipant: 'Average per arrived participant',
totalInteractions: 'Total Interactions',
total: 'Total',
ofArrivedParticipants: 'of arrived participants',
participantsTooltip: 'Total number of participants imported into this event.',
arrivedParticipantsTooltip: 'Participants who arrived at the event and became active.',
averagePerParticipantTooltip: 'Metrics are calculated as an average per arrived participant.',
totalInteractionsTooltip: 'Total participant actions including Saved, Met and Skipped.',


deleteParticipant: 'Delete Participant',
deleteParticipantConfirm: 'Are you sure you want to delete',
thisParticipant: 'this participant',
deleteParticipantWarning: 'This action cannot be undone.',
deleting: 'Deleting...',

myProfile: 'My Profile',
email: 'Email',
organization: 'Organization',
phone: 'Phone',
bio: 'Bio',
editProfile: 'Edit Profile',
deleteMyData: 'Delete My Data',
optional: 'Optional',

deleteProfileData: 'Delete Profile Data',
deleteProfileDataConfirm:
  'Are you sure you want to delete your profile data? This action cannot be undone.',

failedToDeleteProfile: 'Failed to delete profile',

nameRequired: 'Name is required',
phoneRequired: 'Phone number is required',
jobTitleRequired: 'Job title is required',
professionalResumeRequired: 'Professional resume is required',
academicResumeRequired: 'Academic resume is required',
personalResumeRequired: 'Personal resume is required',
fieldRequired: 'This field is required',
fillRequiredFields: 'Please fill all required fields before saving',
draftDescription: ' – matches have not been generated yet.',
readyDescription: ' – event is ready for participants.',
archivedDescription: ' – event is closed and no longer active.',
participantRecalcMessage:
  'The participant {name} was {action} after event match calculation was completed. Matches must be recalculated now.',
added: 'added',
updated: 'updated',
thisParticipant: 'this participant',

participantRecalcStatusMessage:
  'This participant was {action} after event match calculation was completed.',

added: 'added',
updated: 'updated',
  },
  ar: {
    dashboard: 'لوحة التحكم',
    profile: 'الملف الشخصي',
    save: 'حفظ',
    cancel: 'إلغاء',
    logout: 'تسجيل الخروج',
    adminPanel: 'لوحة الإدارة',
  dashboard: 'لوحة التحكم',
  events: 'الفعاليات',
  profile: 'الملف الشخصي',
  privacyPolicy: 'سياسة الخصوصية',
  termsOfUse: 'شروط الاستخدام',
  save: 'حفظ',
  cancel: 'إلغاء',
  logout: 'تسجيل الخروج',

   totalParticipants: 'إجمالي المشاركين',
  uniqueParticipants: 'المشاركون الفريدون',
  totalEvents: 'إجمالي الفعاليات',
  arrivalRate: 'معدل الحضور',

  exportPdf: 'تصدير PDF',
  allEvents: 'جميع الفعاليات',

  liveUpdates: 'تحديثات مباشرة',
  lastUpdated: 'آخر تحديث',
  dashboardSubtitle: 'عرض إحصائيات الإدارة العامة أو فحص فعالية محددة.',
allEvents: 'جميع الفعاليات',
exportPdf: 'تصدير PDF',
liveUpdates: '● تحديثات مباشرة',
paused: '● متوقف مؤقتًا',
lastUpdated: 'آخر تحديث',
totalParticipants: 'إجمالي المشاركين',
uniqueParticipants: 'المشاركون الفريدون',
averagePerActiveEvent: 'المعدل لكل فعالية نشطة',
eventsWithParticipants: 'فعاليات تحتوي على مشاركين',
totalEvents: 'إجمالي الفعاليات',
arrivalRate: 'معدل الحضور',
engagementBreakdown: 'تفصيل التفاعل',
activeUsers: 'المستخدمون النشطون',
saved: 'تم الحفظ',
met: 'تم اللقاء',
skipped: 'تم التجاوز',
draft: 'مسودة',
ready: 'جاهز',
archived: 'مؤرشف',
eventDashboard: 'لوحة تحكم الفعالية',
eventAnalyticsOverview: 'نظرة عامة على تحليلات الفعالية',

totalParticipantsTooltip:
  'إجمالي عدد المشاركين في جميع الفعاليات.',

uniqueParticipantsTooltip:
  'يتم احتساب كل مشارك مرة واحدة فقط حتى لو شارك في عدة فعاليات.',

averagePerActiveEventTooltip:
  'متوسط عدد المشاركين في الفعاليات التي تحتوي على مشارك واحد على الأقل.',

eventsWithParticipantsTooltip:
  'عدد الفعاليات التي تحتوي على مشارك واحد على الأقل.',

arrivalRateTooltip:
  'نسبة المشاركين الذين حضروا وأصبحوا نشطين في المنصة.',

engagementBreakdownTooltip:
  'متوسط التفاعلات التي قام بها المستخدمون النشطون.',

activeUsersTooltip:
  'نسبة المشاركين الذين قاموا بتفاعل واحد على الأقل.',
  draftTooltip: 'لم يتم إنشاء المطابقات بعد.',
readyTooltip: 'الفعالية جاهزة للمشاركين ومتاحة للتسجيل.',
archivedTooltip: 'تم إغلاق الفعالية ولم تعد نشطة.',


eventsPageTitle: 'إدارة الفعاليات',
eventsPageSubtitle: 'إدارة جميع الفعاليات في النظام',

newEvent: 'فعالية جديدة',

searchEvents: 'البحث عن فعاليات...',
allStatuses: 'جميع الحالات',

newest: 'الأحدث',
oldest: 'الأقدم',

date: 'التاريخ',
location: 'الموقع',
status: 'الحالة',

newest: 'الأحدث',
oldest: 'الأقدم',
name_asc: 'الاسم أ-ي',
name_desc: 'الاسم ي-أ',

noEventsYet: 'لا توجد فعاليات بعد',
createFirstEvent: 'أنشئ أول فعالية',
date: 'التاريخ',
location: 'الموقع',
status: 'الحالة',
description: 'الوصف',
arabic: 'العربية',
english: 'الإنجليزية',
hebrew: 'العبرية',
createEvent: 'إنشاء فعالية',
supportedLanguages: 'اللغات المدعومة',
eventName: 'اسم الفعالية',
eventDescription: 'وصف الفعالية',

backToEvents: 'العودة إلى الفعاليات',
eventDetails: 'تفاصيل الفعالية',
eventDetailsSubtitle: 'إدارة الفعالية وعرض تفاصيلها',   
loadingEvent: 'جار تحميل الفعالية...',
eventName: 'اسم الفعالية',
editEvent: 'تعديل الفعالية',
generateQrCode: 'إنشاء رمز QR لتسجيل المشاركين',
deleteEventTooltip: 'حذف الفعالية وجميع البيانات المرتبطة بها',
save: 'حفظ',
cancel: 'إلغاء',
date: 'التاريخ',
location: 'الموقع',
status: 'الحالة',
description: 'الوصف',
languages: 'اللغات',
supportedLanguages: 'اللغات المدعومة',
deleteEvent: 'حذف الفعالية',
deleteEventConfirm: 'هل تريد حذف الفعالية؟ هذا الإجراء لا يمكن التراجع عنه.',
delete: 'حذف',
draft: 'مسودة', 
ready: 'جاهز',
archived: 'مؤرشف',
hebrew: 'العبرية',
english: 'الإنجليزية',
arabic: 'العربية',
backToEvents: 'العودة إلى الفعاليات',
eventDetails: 'تفاصيل الفعالية',
eventDetailsSubtitle: 'إدارة هذه الفعالية وعرض تفاصيلها.',

loadingEvent: 'جاري تحميل الفعالية...',

eventName: 'اسم الفعالية',

editEvent: 'تعديل الفعالية',
generateQrCode: 'إنشاء رمز QR',
deleteEventTooltip: 'حذف الفعالية وجميع البيانات المرتبطة بها',

save: 'حفظ',
cancel: 'إلغاء',
editParticipant: 'تعديل المشارك',
saving: 'جارٍ الحفظ...',
date: 'التاريخ',
location: 'الموقع',
status: 'الحالة',
description: 'الوصف',
languages: 'اللغات',
supportedLanguages: 'اللغات المدعومة',

deleteEvent: 'حذف الفعالية',
deleteEventConfirm:
  'هل أنت متأكد من حذف هذه الفعالية؟ لا يمكن التراجع عن هذا الإجراء.',

delete: 'حذف',

draft: 'مسودة',
ready: 'جاهز',
archived: 'مؤرشف',

hebrew: 'العبرية',
english: 'الإنجليزية',
arabic: 'العربية',

eventDescription: 'وصف الفعالية',

deleteParticipantsFile: 'حذف ملف المشاركين',
deleteParticipantsFileConfirm: 'هل تريد حذف ملف المشاركين وجميع البيانات المستوردة منه؟',

replaceParticipantsFile: 'استبدال ملف المشاركين',
replaceParticipantsFileConfirm: 'استبدال الملف سيحذف البيانات الحالية المستوردة.',

replace: 'استبدال',

processedParticipantsPreview: 'معاينة المشاركين',
processedParticipantsPreviewConfirm: 'فيما يلي معاينة للمشاركين بعد المعالجة.',

noPreviewData: 'لا توجد بيانات للمعاينة',

close: 'إغلاق',

participantRecalculationRequired:
  'مطلوب إعادة حساب للمشارك',

recalculating: 'جاري إعادة الحساب...',
recalculateNow: 'إعادة الحساب الآن',

participantsFileProcessedSuccessfully:
  'تمت معالجة ملف المشاركين بنجاح',

failedToProcessParticipantsFile:
  'فشلت معالجة ملف المشاركين',

participantsFileDeletedSuccessfully:
  'تم حذف ملف المشاركين بنجاح',

failedToDeleteParticipantsFile:
  'فشل حذف ملف المشاركين',

participantUpdated:
  'تم تحديث المشارك بنجاح',

participantDeleted:
  'تم حذف المشارك بنجاح',

participantCreated:
  'تم إنشاء المشارك بنجاح',

failedToUpdateParticipant:
  'فشل تحديث المشارك',

failedToDeleteParticipant:
  'فشل حذف المشارك',

failedToCreateParticipant:
  'فشل إنشاء المشارك',

matchGenerationStartedSuccessfully:
  'تم بدء إنشاء المطابقات بنجاح',

failedToStartMatchGeneration:
  'فشل بدء إنشاء المطابقات',

participantRecalculationCompleted:
  'تمت إعادة الحساب للمشارك {name}',

failedToRecalculateParticipantMatches:
  'فشلت إعادة حساب المطابقات',

noOriginalFileAvailable:
  'لا يوجد ملف أصلي متاح',

failedToDownloadOriginalFile:
  'فشل تنزيل الملف الأصلي',

noParticipantsAvailableToExport:
  'لا يوجد مشاركون للتصدير',

participantsExportedSuccessfully:
  'تم تصدير المشاركين بنجاح',

failedToExportParticipants:
  'فشل تصدير المشاركين',
  participantsDataFile: 'ملف بيانات المشاركين',
participantsWorkflowSubtitle: 'رفع الملف ومعالجته ومراجعة المشاركين وإنشاء المطابقات',

downloadOriginalFile: 'تنزيل الملف الأصلي',
replaceParticipantsFileTooltip: 'استبدال ملف المشاركين الحالي',
deleteParticipantsFileTooltip: 'حذف ملف المشاركين وجميع البيانات المعالجة',

uploading: 'جارٍ الرفع...',
uploaded: 'تم الرفع',
upload: 'رفع',

processing: 'جارٍ المعالجة...',
processed: 'تمت المعالجة',
process: 'معالجة',

loading: 'جارٍ التحميل...',
view: 'عرض',

generating: 'جارٍ إنشاء المطابقات...',
generated: 'تم الإنشاء',
generateMatches: 'إنشاء المطابقات',

loadingParticipants: 'جارٍ تحميل المشاركين...',
viewParticipants: 'عرض المشاركين',
exportParticipants: 'تصدير المشاركين',

fileInfo: 'معلومات الملف',
currentFile: 'الملف الحالي',
uploadedAt: 'تاريخ الرفع',
size: 'الحجم',

processingStatus: 'حالة المعالجة',
importStatus: 'حالة الاستيراد',
matchingStatus: 'حالة المطابقات',

totalRows: 'إجمالي الصفوف',
processedRows: 'الصفوف المعالجة',
failedRows: 'الصفوف الفاشلة',

notStarted: 'لم يبدأ',
pending: 'قيد الانتظار',
completed: 'مكتمل',
failed: 'فشل',

noParticipantsFileUploaded: 'لم يتم رفع ملف مشاركين بعد',
uploadParticipantsFileFirst: 'ابدأ برفع ملف CSV أو Excel للمشاركين',
participantsFileTooltipIntro: 'قم برفع ملف Excel (.xlsx) أو CSV يحتوي على بيانات المشاركين.',
participantsFileTooltipColumns: 'يجب أن تتطابق أسماء الأعمدة مع أسماء الحقول المطلوبة:',
name: 'الاسم',
phoneNumber: 'رقم الهاتف',
jobTitle: 'المسمى الوظيفي',
academicResume: 'السيرة الأكاديمية',
professionalResume: 'السيرة المهنية',
personalResume: 'السيرة الشخصية',
iWantToMeet: 'أريد أن ألتقي',
photoUrl: 'رابط الصورة',
linkedIn: 'LinkedIn',
workflow: 'سير العمل',
uploadFile: 'رفع ملف',
processFile: 'معالجة الملف',
generateBeforeProcessNotPossible: 'لا يمكن إنشاء المطابقات قبل معالجة الملف.',

participants: 'المشاركون',
participantsModalSubtitle: 'عرض المشاركين الذين تمت معالجتهم لهذه الفعالية. يمكنك تعديل أو إضافة أو إزالة مشاركين من الفعالية.',
addParticipant: 'إضافة مشارك',
searchParticipantsPlaceholder: 'البحث عن مشاركين حسب الاسم أو الهاتف أو الوظيفة أو السيرة أو تفضيل اللقاء',
noParticipantsAvailable: 'لا يوجد مشاركون بعد. قم برفع ومعالجة ملف أو أضف مشاركين يدويًا.',
noParticipantsMatchSearch: 'لا يوجد مشاركون يطابقون البحث.',
linkedInUrl: 'رابط LinkedIn',
actions: 'إجراءات',
openPhoto: 'فتح الصورة',
openLinkedInProfile: 'فتح ملف LinkedIn',
edit: 'تعديل',
createEventQr: 'إنشاء QR للفعالية',
copyLink: 'نسخ الرابط',
downloadQr: 'تنزيل QR',

eventAnalytics: 'تحليلات الفعالية',
eventAnalyticsSubtitle: 'نظرة عامة على بيانات الفعالية',
loadingAnalytics: 'جارٍ تحميل التحليلات...',
noAnalyticsAvailable: 'لا توجد تحليلات بعد',
arrivedParticipants: 'المشاركون الذين حضروا',
averagePerArrivedParticipant: 'المتوسط لكل مشارك حضر',
totalInteractions: 'إجمالي التفاعلات',
total: 'الإجمالي',
ofArrivedParticipants: 'من المشاركين الذين حضروا',
participantsTooltip: 'إجمالي عدد المشاركين الذين تم استيرادهم إلى الفعالية.',
arrivedParticipantsTooltip: 'المشاركون الذين حضروا وأصبحوا نشطين في المنصة.',
averagePerParticipantTooltip: 'يتم حساب المؤشرات كمعدل لكل مشارك حضر.',
totalInteractionsTooltip: 'إجمالي التفاعلات بما يشمل الحفظ واللقاءات والتجاوز.',

deleteParticipant: 'حذف المشارك',
deleteParticipantConfirm: 'هل أنت متأكد أنك تريد حذف',
thisParticipant: 'هذا المشارك',
deleteParticipantWarning: 'لا يمكن التراجع عن هذا الإجراء.',
deleting: 'جارٍ الحذف...',

myProfile: 'ملفي الشخصي',
email: 'البريد الإلكتروني',
organization: 'المؤسسة',
phone: 'الهاتف',
bio: 'نبذة',
editProfile: 'تعديل الملف الشخصي',
deleteMyData: 'حذف بياناتي',
optional: 'اختياري',

deleteProfileData: 'حذف بيانات الملف الشخصي',
deleteProfileDataConfirm:
  'هل أنت متأكد من حذف بيانات ملفك الشخصي؟ لا يمكن التراجع عن هذا الإجراء.',

failedToDeleteProfile: 'فشل حذف الملف الشخصي',
nameRequired: 'الاسم مطلوب',
phoneRequired: 'رقم الهاتف مطلوب',
jobTitleRequired: 'المسمى الوظيفي مطلوب',
professionalResumeRequired: 'السيرة المهنية مطلوبة',
academicResumeRequired: 'السيرة الأكاديمية مطلوبة',
personalResumeRequired: 'السيرة الشخصية مطلوبة',
fieldRequired: 'هذا الحقل مطلوب',
fillRequiredFields: 'يرجى تعبئة جميع الحقول المطلوبة قبل الحفظ',

draftDescription: ' – لم يتم إنشاء المطابقات بعد.',
readyDescription: ' – الفعالية جاهزة للمشاركين.',
archivedDescription: ' – الفعالية مغلقة ولم تعد نشطة.',

participantRecalcMessage:
  'المشارك {name} تم {action} بعد اكتمال حساب المطابقات للفعالية. يجب إعادة حساب المطابقات الآن.',
added: 'إضافته',
updated: 'تحديثه',
thisParticipant: 'هذا المشارك',

participantRecalcStatusMessage:
  'تم {action} هذا المشارك بعد اكتمال حساب المطابقات للفعالية.',

added: 'إضافة',
updated: 'تحديث',
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('lang') || 'he',
  fallbackLocale: 'en',
  messages
})