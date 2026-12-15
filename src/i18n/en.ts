import Constants from "../util/Constants";
import type IntlData from "../model/IntlData";

const en: IntlData = {
  locale: Constants.LANG.EN.locale,
  messages: {
    "please-wait": "Please wait...",
    create: "Create",
    save: "Save",
    cancel: "Cancel",
    "not-implemented": "Not implemented, yet!",
    edit: "Edit",
    remove: "Remove",
    moreActions: "More actions",
    required: "Required",
    optional: "Optional",
    actions: "Actions",
    description: "Description",
    submit: "Submit",
    approve: "Approve",
    backups: "Backups",
    date: "Date",
    time: "Time",
    close: "Close",
    copy: "Copy",
    filters: "Filters",
    "copy.success": "Copied!",
    "basic-information": "Basic Information",
    "created-info": "Created by {author} on {date}",
    "select.placeholder": "Select...",
    "select.loading": "Loading...",
    "help.title": "Help",
    "multilingual.title":
      "Attribute value can be provided in multiple languages",
    "input.markdown": "Styling with Markdown is supported.",

    "connection.error": "Unable to connect to the server.",
    "ajax.unparseable-error":
      "Action failed. Server responded with unexpected error. If necessary, see browser log for more details.",
    "ajax.failed": "Unable to load data from the server.",

    "footer.copyright": "KBSS at FEE CTU in Prague",
    "footer.version": "Version",
    "footer.version.tooltip":
      "Application version. Click to view release notes.",
    "footer.apidocs": "API",
    "footer.apidocs.tooltip": "Server API documentation.",

    "news-viewer.title": "News",

    "auth.redirect-message": "Redirecting you to the authorization service.",
    "auth.unavailable-message":
      "Authorization service is not available. Please contact system administrators.",

    "login.title": "Log in",
    "login.subtitle": "Please login to continue",
    "login.username": "Username",
    "login.username.placeholder": "Enter Your Username",
    "login.password": "Password",
    "login.password.placeholder": "Enter Your Password",
    "login.submit": "Login",
    "login.register": "Register",
    "login.register.label": "Don't have an account? <a>Register</a>",
    "login.forgotPassword.label": "<a>Forgot your password?</a>",
    "login.error": "Authentication failed.",
    "login.progress-mask": "Logging in...",
    "login.locked": "Account locked.",
    "login.disabled": "Account disabled.",
    "login.public-view-link": "Or <a>explore</a> vocabularies and terms",

    "register.title": "Registration",
    "register.subtitle": "Please register to continue",
    "register.first-name": "First name",
    "register.last-name": "Last name",
    "register.username": "Username",
    "register.username.help": "Enter your email address",
    "register.password": "Password",
    "register.password-confirm": "Confirm password",
    "register.passwords-not-matching.tooltip": 'Passwords don"t match.',
    "register.submit": "Register",
    "register.mask": "Registering...",
    "register.error": "Unable to register user account.",
    "register.login": "Log in",
    "register.login.error": "Unable to login into the newly created account.",
    "register.login.label": "Already a member? <a>Log in</a>",
    "register.username-exists.tooltip": "Username already exists",
    "register.username.notValidEmail": "Username has to be an email address",

    "forgotPassword.title": "Forgot password",
    "forgotPassword.mask": "Sending...",
    "forgotPassword.login.label": "Back to <a>Log in</a>",
    "forgotPassword.username": "Username",
    "forgotPassword.username.placeholder": "Enter Your Username",
    "forgotPassword.username.notValidEmail":
      "Username has to be an email address",
    "forgotPassword.submit": "Send recovery email",
    "forgotPassword.success": "Email sent",

    "resetPassword.passwordsNotEqual": "Passwords don't match",
    "resetPassword.mask": "Changing password...",
    "resetPassword.title": "Change password",
    "resetPassword.login.label": "Back to <a>Log in</a>",
    "resetPassword.password": "New password",
    "resetPassword.password.placeholder": "Choose a new password",
    "resetPassword.password.confirm": "Confirm password",
    "resetPassword.submit": "Change password",
    "resetPassword.success": "Password changed",
    "resetPassword.invalidToken":
      "Invalid or expired password change link. Please request a password change again.",

    "createPassword.passwordsNotEqual": "Passwords don't match",
    "createPassword.requirements":
      "Password must be at least {minLength} characters long and contain at least one lowercase and uppercase letter and a number",
    "createPassword.mask": "Creating password...",
    "createPassword.title": "Create password",
    "createPassword.password": "New password",
    "createPassword.password.placeholder": "Choose a new password",
    "createPassword.password.confirm": "Confirm password",
    "createPassword.submit": "Create password",
    "createPassword.success": "Password created",
    "createPassword.invalidToken":
      "Invalid or expired password create link. Please request a password change.",

    "main.nav.dashboard": "Dashboard",
    "main.nav.vocabularies": "Vocabularies",
    "main.nav.statistics": "Statistics",
    "main.nav.search": "Search",
    "main.nav.admin": "Administration",
    "main.nav.create-vocabulary": "New Vocabulary",
    "main.nav.import-vocabulary": "Import Vocabulary",
    "main.user-profile": "User profile",
    "main.logout": "Log out",
    "main.search.placeholder": "Search",
    "main.search.tooltip": "Go to the search screen",
    "main.search.count-info-and-link":
      "Showing {displayed} of {count} results. See all results.",
    "main.search.no-results": "No results found. Click to try advanced search.",
    "main.search.facetsActive":
      "{count, plural, one {# active facet} other {# active facets}}",
    "main.lang-selector.tooltip": "Select user interface language",

    "dashboard.widget.assetList.empty": "Found no assets to show here.",
    "dashboard.widget.assetList.new.tooltip": "New since your last visit.",
    "dashboard.widget.assetList.lastEditMessage":
      "{operation, select, edit {Edited} other {Created}} by {user} {when}.",
    "dashboard.widget.assetList.lastEditMessageByYou":
      "{operation, select, edit {Edited} other {Created}} by You {when}.",
    "dashboard.widget.lastEditedAssets.title": "Last edited assets",
    "dashboard.widget.lastEditedAssets.all.title": "All",
    "dashboard.widget.lastEditedAssets.mine.title": "Mine",
    "dashboard.widget.lastEditedAssets.lastEditDate": "Last edited/created",
    "dashboard.widget.typeFrequency.title": "Term count in vocabularies",
    "dashboard.widget.alert.news":
      "TermIt is released in a new version {version}. Have a look at what's new by clicking on Version in the bottom right corner of application.",
    "dashboard.widget.donut.total-terms": "Total terms",
    "dashboard.widget.commentList.empty": "You will see here last comments.",
    "dashboard.widget.commentList.lastComment": "Last comment of the term.",
    "dashboard.widget.commentList.myLastComment": "...",
    "dashboard.widget.commentList.message": "{when} by {user} .",
    "dashboard.widget.commentList.messageByYou": "{when} by You .",
    "dashboard.widget.lastCommentedAssets.title": "Last commented terms",
    "dashboard.widget.lastCommentedAssets.all.title": "All",
    "dashboard.widget.lastCommentedAssets.mine.title": "Mine",
    "dashboard.widget.lastCommentedAssets.inReactionToMine.title":
      "With reaction to my comment",
    "dashboard.widget.lastCommentedAssets.byMe.title": "With my comment",

    "unauthorized.message": "You are not authorized to access this part.",

    "administration.users": "Users",
    "administration.users.name": "Name",
    "administration.users.username": "Username",
    "administration.users.status": "Status",
    "administration.users.status.locked": "Locked",
    "administration.users.status.locked.help":
      "User account is locked due to exceeding the maximum amount of unsuccessful login attempts, or the account is waiting for the user to set a new password. User cannot log in under this account unless they reset their password or an administrator sets a new password for it.",
    "administration.users.status.disabled": "Disabled",
    "administration.users.status.disabled.help":
      "User account has been disabled by an administrator and cannot be used to log in.",
    "administration.users.status.active": "Active",
    "administration.users.status.active.help":
      "User account is active and can be used to log in as usual.",
    "administration.users.status.action.enable": "Enable",
    "administration.users.status.action.enable.tooltip": "Enable this user",
    "administration.users.status.action.enable.success":
      "User {name} successfully enabled.",
    "administration.users.status.action.disable": "Disable",
    "administration.users.status.action.disable.tooltip": "Disable this user",
    "administration.users.status.action.disable.success":
      "User {name} successfully disabled.",
    "administration.users.status.action.unlock": "Unlock",
    "administration.users.status.action.unlock.tooltip": "Unlock this user",
    "administration.users.status.action.unlock.success":
      "User {name} successfully unlocked.",
    "administration.users.status.action.changeRole.success":
      "The role was changed.",
    "administration.users.action.changerole.tooltip":
      "Change role of the selected user",
    "administration.users.action.changerole": "Change role",
    "administration.users.roles.edit.title": 'Role of the user "{name}"',
    "administration.users.role": "Role",
    "administration.users.role.managedAssetsNotEmpty":
      "Selected user manages the following vocabularies. Before restricting their role, you have to revoke their managing access.",
    "administration.users.create": "Create user",
    "administration.users.create.tooltip": "Allows to create new user account",
    "administration.users.create.title": "New user",
    "administration.users.create.created":
      'User "{name}" successfully created.',
    "administration.users.you": "This is you",
    "administration.users.oidc":
      "An external authentication service is used to manage users.",
    "administration.users.create.password-toggle.user": "Send activation email",
    "administration.users.create.password-toggle.admin": "Enter password now",
    "administration.users.create.password-toggle.tooltip.user":
      "An email will be sent to the new user with a link to create a new password.",
    "administration.users.create.password-toggle.tooltip.admin":
      "Enter the password for the new user now.",
    "administration.users.create.submit": "Create user",
    "administration.maintenance.title": "Maintenance",
    "administration.maintenance.invalidateCaches": "Invalidate caches",
    "administration.maintenance.invalidateCaches.tooltip":
      "Invalidate system's internal caches",
    "administration.maintenance.invalidateCaches.success":
      "Caches successfully cleared.",
    "administration.maintenance.clearLongRunningTasksQueue":
      "Clear background process queue",
    "administration.maintenance.clearLongRunningTasksQueue.tooltip":
      "Clears the queue of processes that are waiting to be executed in the background",
    "administration.maintenance.clearLongRunningTasksQueue.success":
      "Background process queue successfully cleared.",
    "administration.maintenance.reloadFTS": "Reload search indexes",
    "administration.maintenance.reloadFTS.tooltip":
      "Triggers re-initialization of full-text search indexes, if available.",
    "administration.maintenance.reloadFTS.success": "Search indexes reloaded.",
    "administration.groups": "User groups",
    "administration.groups.create": "Create group",
    "administration.groups.create.tooltip": "Allows to create a new user group",
    "administration.groups.create.success": "User group successfully created.",
    "administration.groups.remove.type": "user group",
    "administration.groups.remove.success": "User group successfully removed.",
    "administration.groups.update": "Update user group",
    "administration.groups.update.success": "User group successfully updated.",
    "administration.groups.label.invalid":
      "User group label must not be empty.",
    "administration.groups.members": "Group members",
    "administration.customization.title": "Customization",
    "administration.customization.customAttribute": "Custom attribute",
    "administration.customization.customAttributes.title": "Custom attributes",
    "administration.customization.customAttributes.domain": "Domain",
    "administration.customization.customAttributes.range": "Range",
    "administration.customization.customAttributes.add": "Create attribute",
    "administration.customization.customAttributes.labelExists":
      "Attribute called {label} already exists",
    "administration.customization.customAttributes.update": "Update attribute",
    "administration.customization.customAttributes.update.success":
      "Attribute successfully updated.",
    "administration.customization.customAttributes.annotatedRelationships":
      "Applicable to relationship properties",
    "administration.customization.customAttributes.annotatedRelationships.help":
      "Select which term relationship properties this custom attribute can annotate. Only applicable when domain is 'Term relationship'.",
    "administration.customization.customAttributes.removal.description":
      'Are you sure you want to permanently remove custom attribute "{label}"?',
    "administration.customization.customAttributes.removal.removeUsages":
      "Remove all usages of the custom attribute.",
    "administration.customization.customAttributes.removal.removeUsages.tooltip":
      "If you decide not to remove the usages, the attribute value will remain in the data (available and editable in 'Other properties').",
    "administration.customization.customAttributes.removal.confirm":
      "To confirm the deletion of the custom attribute and all its uses, enter the attribute name",
    "administration.customization.customAttributes.migrate.iri.title":
      "Change identifier of a custom attribute",
    "administration.customization.customAttributes.migrate.iri.confirmLabel":
      "To confirm, enter the name of the custom attribute",

    "administration.customization.customAttributes.symmetric": "Symmetric",
    "administration.customization.customAttributes.symmetric.tooltip":
      "Attribute is symmetric",
    "administration.customization.customAttributes.symmetric.help":
      "In a symmetric relationship, setting it in one direction automatically applies it in the opposite direction.",

    "administration.customization.customAttributes.profile.import.title":
      "Import profile",
    "administration.customization.customAttributes.profile.import.heading":
      "Import a profile of custom attributes",
    "administration.customization.customAttributes.profile.import.description":
      "Import a profile of custom attributes from a file or from its URI. Custom attributes contained in the profile will be added to this TermIt instance.",
    "administration.customization.customAttributes.profile.import.url.label":
      "Profile URI",
    "administration.customization.customAttributes.profile.import.url.hint":
      "Enter the direct URI to the profile. The profile will be automatically downloaded.",
    "administration.customization.customAttributes.profile.import.selectProfile":
      "No profile selected",
    "administration.customization.customAttributes.profile.import.downloadFailed":
      "Failed to download profile from specified URI",
    "administration.customization.customAttributes.profile.import.invalidProfile":
      "Invalid profile",
    "administration.customization.customAttributes.profile.import.loading":
      "Loading profile...",
    "administration.customization.customAttributes.profile.import.attributes":
      "The following custom attributes will be imported:",
    "administration.customization.customAttributes.profile.import.success":
      "Profile successfully imported.",
    "administration.customization.customAttributes.profile.import.tabs.uri":
      "URI",
    "administration.customization.customAttributes.profile.import.tabs.file":
      "File",

    "administration.customization.customAttributes.profile.export.title":
      "Export profile",
    "administration.customization.customAttributes.profile.export.heading":
      "Export a profile of custom attributes",
    "administration.customization.customAttributes.profile.export.description":
      "Enter the name and description of the profile to export and select custom attributes that should be included in the profile.",
    "administration.customization.customAttributes.profile.export.description2":
      "The profile name and description are shown to administrators before they import the profile. You can share the exported profile as a file or, if it is published online, via its URI.",
    "administration.customization.customAttributes.profile.name":
      "Profile name",
    "administration.customization.customAttributes.profile.description":
      "Profile description",

    "asset.link.tooltip": "View detail of this asset",
    "asset.iri": "Identifier",
    "asset.create.iri.help":
      "Asset identifier in the form of Internationalized Resource Identifier (IRI). Identifier will " +
      "be automatically generated based on the specified label. Or you can set it manually.",
    "asset.label": "Label",
    "asset.label.placeholder": "Enter label",
    "asset.create.button.text": "Create",
    "asset.author": "Author",
    "asset.created": "Created",
    "asset.create.showAdvancedSection": "Show advanced options",
    "asset.create.hideAdvancedSection": "Hide advanced options",
    "asset.remove.tooltip": "Remove this asset",
    "asset.remove.dialog.title": 'Remove {type} "{label}"?',
    "asset.modify.dialog.title": 'Modify {type} "{label}"',
    "asset.remove.dialog.text":
      'Are you sure you want to remove {type} "{label}"?',

    "asset.migrate.iri.label": "Change Identifier",
    "asset.migrate.iri.dangerZone.label": "Danger Zone",
    "asset.migrate.iri.dangerZone.description":
      "Identifiers should be unique and immutable. Changing them will break external links from resources and clients outside TermIt!",
    "asset.migrate.iri.originalIri": "Original identifier",
    "asset.migrate.iri.newIri": "New identifier",
    "asset.migrate.iri.error.sameAsOriginal":
      "The new identifier must not be the same as the original identifier",
    "asset.migrate.iri.error.preferredNamespace":
      "The new identifier must use the vocabulary namespace: {namespace}",
    "asset.migrate.iri.error.invalidIri": "Invalid identifier",
    "asset.migrate.iri.error.failure": "Identifier migration failed",
    "asset.migrate.iri.started":
      "The identifier change will be performed in the background. Please do not make any further changes until it is finished.",
    "asset.migrate.iri.completed": "Identifier change completed",

    "term.remove.description":
      'Are you sure you want to permanently remove the term "{label}"? Choose how to handle dependent data.',
    "term.remove.references.found":
      "This term is referenced by {count, plural, one {# relationship} other {# relationships}}.",
    "term.remove.references.source": "Referencing entity",
    "term.remove.references.relationship": "Relationship",
    "term.remove.subTermsStrategy": "Handling of sub terms",
    "term.remove.subTermsStrategy.reconnect": "Move sub terms up one level",
    "term.remove.subTermsStrategy.reconnect.description":
      "Each sub term becomes a child of the parent terms of the term being removed. If the term is a root term, its sub terms become root terms.",
    "term.remove.subTermsStrategy.cascade": "Remove all sub terms",
    "term.remove.subTermsStrategy.cascade.description":
      "Recursively removes all sub terms.",
    "term.remove.occurrences": "Remove term occurrences",
    "term.remove.occurrences.hint":
      "If this option is not selected and the term has occurrences, removal will fail.",
    "term.remove.relationships": "Remove relationships referencing this term",
    "term.remove.relationships.hint":
      "If this option is not selected and any relationship references the term, removal will fail.",

    "asset.modify.error.cannotRemoveVocabularyPrimaryLanguage":
      "Cannot remove translation in the vocabulary primary language!",

    "document.remove.tooltip.disabled":
      "In order to delete the document, delete the files first.",

    "vocabulary.management": "Vocabulary Management",
    "vocabulary.management.vocabularies": "Vocabularies",
    "vocabulary.management.empty":
      "No vocabularies found. Start by creating one.",
    "vocabulary.management.startTextAnalysis.title":
      "Start text analysis on definitions of terms in all vocabularies",
    "vocabulary.management.new": "New Vocabulary",
    "vocabulary.vocabularies.create.tooltip": "Create new vocabulary",
    "vocabulary.vocabularies.import.tooltip":
      "Create vocabulary by importing data",
    "vocabulary.vocabularies.select.placeholder":
      "Start typing to filter vocabularies by name",
    "vocabulary.title": "Title",
    "vocabulary.migrate.iri.title": "Change identifier of the vocabulary",
    "vocabulary.migrate.iri.confirmLabel":
      "To confirm, enter the name of the vocabulary",

    "vocabulary.primaryLanguage": "Primary vocabulary language",
    "vocabulary.preferredNamespaceUri": "Preferred namespace URI",
    "vocabulary.preferredNamespaceUri.editReadonly":
      "Preferred namespace URI cannot be changed because it would break term identifier resolution",
    "vocabulary.preferredNamespacePrefix": "Preferred namespace prefix",
    "vocabulary.create.title": "Create Vocabulary",
    "vocabulary.create.submit": "Create",
    "vocabulary.create.files": "Files",
    "vocabulary.create.files.help":
      "Optional. You can upload files (e.g. a texts of law) here.",
    "vocabulary.comment": "Description",
    "vocabulary.summary.title": "{name} - Summary",
    "vocabulary.summary.gotodetail.label": "View terms in this vocabulary",
    "vocabulary.summary.gotodetail.text": "View",
    "vocabulary.summary.export.title":
      "Export glossary terms from this vocabulary",
    "vocabulary.summary.export.text": "Export",
    "vocabulary.summary.export.type": "Export type",
    "vocabulary.summary.export.format": "Export format",
    "vocabulary.summary.export.skos": "Basic SKOS",
    "vocabulary.summary.export.skos.title":
      "Export a SKOS-compatible glossary.",
    "vocabulary.summary.export.skosFull": "Full SKOS",
    "vocabulary.summary.export.skosFull.title":
      "Export a SKOS-compatible glossary including all additional properties of terms.",
    "vocabulary.summary.export.skosWithRefs": "Basic SKOS + exact matches",
    "vocabulary.summary.export.skosWithRefs.title":
      "Export a SKOS-compatible glossary including terms from other vocabularies referenced via the exact match relationship.",
    "vocabulary.summary.export.skosFullWithRefs": "Full SKOS + exact matches",
    "vocabulary.summary.export.skosFullWithRefs.title":
      "Export a SKOS-compatible glossary including all additional properties of terms. The export also contains terms from other vocabularies referenced via the exact match relationship.",
    "vocabulary.summary.export.excel": "Excel",
    "vocabulary.summary.export.excel.title": "Export to MS Excel.",
    "vocabulary.summary.export.ttl": "Turtle",
    "vocabulary.summary.export.ttl.title": "Export to Turtle (RDF).",
    "vocabulary.summary.export.rdfxml": "RDF/XML",
    "vocabulary.summary.export.rdfxml.title": "Export to RDF/XML (RDF).",
    "vocabulary.summary.export.error":
      "Unable to retrieve exported data from server response.",
    "vocabulary.summary.import.action": "Load from file",
    "vocabulary.summary.import.action.tooltip":
      "Load vocabulary data from a file containing data in SKOS or MS Excel format",
    "vocabulary.summary.import.dialog.title":
      "Import vocabulary content from file",
    "vocabulary.summary.import.dialog.tab.replaceContent": "Replace content",
    "vocabulary.summary.import.dialog.tab.translations": "Import translations",
    "vocabulary.summary.import.dialog.label":
      "Upload an exported version of this vocabulary",
    "vocabulary.summary.import.dialog.skosImport":
      "In the SKOS format and containing a single skos:ConceptScheme with IRI corresponding to the IRI of this vocabulary",
    "vocabulary.summary.import.dialog.excelImport":
      "As an MS Excel file corresponding to <a>this template</a>",
    "vocabulary.summary.import.excel.template.tooltip":
      "Download a MS Excel template",
    "vocabulary.summary.import.nonEmpty.warning":
      "Vocabulary is not empty, existing data will be overwritten by the imported.",
    "vocabulary.summary.import.translations.label":
      "Upload an MS Excel file corresponding to <a>this template</a> from which translations of existing terms in this vocabulary will be imported.",
    "vocabulary.summary.import.translations.help":
      "Existing data will not be changed.",
    "vocabulary.import.type.skos": "SKOS",
    "vocabulary.import.type.skos-external": "SKOS - external",
    "vocabulary.import.type.excel": "MS Excel",
    "vocabulary.import.action": "Import",
    "vocabulary.import.dialog.title": "Import vocabulary",
    "vocabulary.import.dialog.message":
      "Imported file must be in the SKOS format. " +
      "The file must contain exactly one instance of skos:ConceptScheme.",
    "vocabulary.import.dialog.external.message":
      "Select vocabularies to import.",
    "vocabulary.import.dialog.external.errormessage":
      "There are no available vocabularies. ",
    "vocabulary.import.dialog.external.button": "Import selected vocabularies",
    "vocabulary.import.title": "Import vocabulary",
    "vocabulary.import.success": "Vocabulary successfully imported.",
    "vocabulary.import.success.message": "Vocabulary successfully imported.",
    "vocabulary.import.error.message": "Failed to import vocabulary.",
    "vocabulary.import.allow-changing-identifiers":
      "Allow changing identifiers",
    "vocabulary.import.allow-changing-identifiers.tooltip":
      "When ticked, identifiers colliding with existing ones will be replaced by new ones.",
    "vocabulary.summary.startTextAnalysis.title":
      "Start text analysis on definitions of all terms in this vocabulary",
    "vocabulary.summary.model.label": "Model relationships",
    "vocabulary.summary.model.title":
      "Model relationships between terms in this vocabulary using an external tool",
    "vocabulary.summary.model.open": "Open",
    "vocabulary.summary.model.dialog.title":
      "Model relationships of terms in {vocabulary}",
    "vocabulary.summary.model.dialog.text":
      "Select vocabularies you want to open for modeling. Vocabularies related to the one being open are pre-selected as they are required by the modeling tool.",
    "vocabulary.updated.message": "Vocabulary successfully updated.",
    "vocabulary.created.message": "Vocabulary successfully created.",
    "vocabulary.sync.started.message":
      "Vocabulary sync started in the background.",
    "vocabulary.sync.finished.message": "Vocabulary sync finished.",
    "vocabulary.detail.subtitle": "Created by {author} on ",
    "vocabulary.detail.tabs.metadata": "Metadata",
    "vocabulary.detail.tabs.termdetail": "Term Detail",
    "vocabulary.detail.files": "Files",
    "vocabulary.detail.files.file": "Filename",
    "vocabulary.detail.imports": "Imports",
    "vocabulary.detail.imports.edit": "Imports vocabularies",
    "vocabulary.detail.imports.help":
      "Imported vocabularies are used to create a hierarchy among terms. In particular, terms from imported vocabularies can be used as parent terms for terms in this dictionary.",
    "vocabulary.detail.document": "Document",
    "vocabulary.detail.related": "Related vocabularies",
    "vocabulary.detail.related.help":
      "Related vocabularies are used to pre-filter the selection of related terms and synonyms to include only those from related vocabularies. This pre-filtering can be turned off.",
    "vocabulary.text-analysis.invoke.message":
      "Text analysis of terms' definitions in this vocabulary invoked.",
    "vocabulary.all.text-analysis.invoke.message":
      "Text analysis of terms' definitions in all vocabularies invoked.",
    "vocabulary.termchanges.creations": "Created terms",
    "vocabulary.termchanges.updates": "Updated terms",
    "vocabulary.termchanges.deletions": "Deleted terms",
    "vocabulary.termchanges.termcount": "Changed term count",
    "vocabulary.termchanges.loading": "Loading changes ...",
    "vocabulary.termchanges.empty": "No creations/updates of terms found.",
    "vocabulary.removed.message": "Vocabulary successfully removed.",
    "vocabulary.document.label": "Document for {vocabulary}",
    "vocabulary.document.attach": "Attach document",
    "vocabulary.document.create": "Create a new document",
    "vocabulary.document.create.title": "Create a document",
    "vocabulary.document.select": "Select an existing document",
    "vocabulary.document.select.title": "Select a document",
    "vocabulary.document.set": "Set document",
    "vocabulary.document.remove": "Detach document",
    "vocabulary.document.set.label": "Document label",
    "vocabulary.snapshot.create.label": "Create snapshot",
    "vocabulary.snapshot.create.title":
      "Create a snapshot of this vocabulary and all other vocabularies that are (indirectly) connected to it via term relationships. The snapshot is a read-only copy of the whole vocabulary content and can be used to demarcate important milestones in the vocabulary lifecycle.",
    "vocabulary.snapshot.create.dialog.text.no-related":
      "Are you sure you want to create a snapshot of this vocabulary?",
    "vocabulary.snapshot.create.dialog.text":
      "Are you sure you want to create a snapshot of this vocabulary? This action will also create {count, plural, one {a snapshot of one vocabulary that is connected to this via via term relationships.}" +
      "other {snapshots of # vocabularies that are (even indirectly) connected to this one via term relationships} }.",
    "vocabulary.snapshot.create.dialog.confirm": "Create",
    "vocabulary.snapshot.create.success":
      "Vocabulary revision successfully created.",
    "vocabulary.acl": "Access control",
    "vocabulary.acl.record.create": "New record",
    "vocabulary.acl.record.create.title":
      "Create a new record in this vocabulary's access control list",
    "vocabulary.acl.record.create.dialog.title":
      "Create new access control record",
    "vocabulary.acl.record.save.success":
      "Access control record successfully saved.",
    "vocabulary.acl.record.remove.success":
      "Access control record successfully removed.",
    "vocabulary.acl.record.holder": "Access holder",
    "vocabulary.acl.record.level": "Access level",
    "vocabulary.acl.record.remove.dialog.title":
      "Remove access control record?",
    "vocabulary.acl.record.remove.dialog.text":
      'Are you sure you want to remove access control record for "{holder}"?',
    "vocabulary.acl.record.update.dialog.title": "Update access control record",
    "vocabulary.acl.record.update.success":
      "Access control record successfully updated.",
    "vocabulary.batchEdit.title": "Batch edit terms",
    "vocabulary.batchEdit.propertyToEdit": "Property to edit",
    "vocabulary.batchEdit.propertySelect.placeholder": "Select property",
    "vocabulary.batchEdit.button": "Batch Edit ({count})",
    "vocabulary.batchEdit.selectedTerms": "Selected Terms",
    "vocabulary.batchEdit.noExistingValues": "No existing values",
    "vocabulary.batchEdit.hideValues": "Hide current values",
    "vocabulary.batchEdit.showValues": "Show current values",

    "vocabulary.term.created.message": "Term successfully created.",
    "vocabulary.select-vocabulary": "Select a Vocabulary",

    "vocabulary.remove.dialog.text.nonEmpty":
      "Do you really want to remove the <b>non-empty</b> vocabulary?",
    "vocabulary.remove.dialog.text.empty":
      "Do you really want to remove the <b>empty</b> vocabulary?",
    "vocabulary.remove.dialog.text.termCount":
      "Deleting it will permanently delete {count, plural, one {<b>1</b> term} other {<b>#</b> terms}}, document and all related files.",
    "vocabulary.remove.dialog.text.permanent":
      "This action is permanent and cannot be undone!",
    "vocabulary.remove.dialog.relationsExists.text":
      "Relations with other vocabularies exist, the vocabulary cannot be removed.",
    "vocabulary.remove.dialog.relations": "Relations",
    "vocabulary.remove.dialog.relations.error.cantRemove":
      "Vocabulary cannot be removed!",
    "vocabulary.remove.dialog.relations.error.vocabularyRelations":
      "{vocabularyRelations, plural, one {<b>1</b> relation to another vocabulary} other {<b>#</b> relations with other vocabularies}} exists.",
    "vocabulary.remove.dialog.relations.error.termsRelations":
      "{termsRelations, plural, one {<b>1</b> term relation} other {<b>#</b> term relations}} exists.",
    "vocabulary.remove.dialog.input.label":
      "To confirm, enter the name of the vocabulary",

    "resource.created.message": "Resource successfully created.",
    "resource.updated.message": "Resource successfully updated.",
    "resource.removed.message": "Resource successfully removed.",

    "resource.create.file.select.label":
      "Drag & drop a file here, or click to select file",
    "resource.reupload.file.select.label": "Upload a new version of the file",
    "resource.metadata.description": "Description",
    "resource.metadata.file.content": "Content",
    "resource.metadata.file.content.view": "View",
    "resource.metadata.file.content.view.tooltip":
      "View file content and annotate it",
    "resource.metadata.file.content.download": "Download",
    "resource.metadata.file.content.download.tooltip": "Download the file",
    "resource.metadata.file.content.download.original": "Download original",
    "resource.metadata.file.content.download.original.tooltip":
      "Download the original uploaded file",
    "resource.metadata.document.files.actions.add": "Add",
    "resource.metadata.document.files.actions.add.tooltip":
      "Add new file to this document",
    "resource.metadata.document.files.actions.add.dialog.title": "New file",
    "resource.metadata.document.files.empty":
      "No files found. Start by adding some.",
    "resource.file.vocabulary.create": "Add File",
    "resource.file.backup.reason": "Backup reason",
    "resource.file.backup.reason.reupload": "Reupload",
    "resource.file.backup.reason.text_analysis": "Text analysis",
    "resource.file.backup.reason.new_occurrence": "New occurrence",
    "resource.file.backup.reason.remove_occurrence": "Occurrence removal",
    "resource.file.backup.reason.scheduled": "Scheduled",
    "resource.file.backup.reason.backup_restore": "Backup restored",
    "resource.file.backup.reason.unknown": "Unknown",
    "resource.file.backup.restore": "Restore backup",
    "resource.file.backup.restore.failure": "Failed to restore the backup",
    "resource.file.backup.restore.success": "The backup is being restored",

    "term.language.selector.item":
      "View term data in language: {nativeLang} ({lang})",
    "term.language.add.placeholder": "Select...",
    "term.iri.help":
      "Term identifier in the form of Internationalized Resource Identifier (IRI). It will be " +
      "generated automatically based on the specified label, but you can adjust it manually. The identifier " +
      'can contain just alphanumerical characters and dashes ("-"). Slashes ("/") are used to separate ' +
      "hierarchical components of identifiers. It must belong to the vocabulary namespace.",
    "term.label.help":
      "(Required) text uniquely describing the given concept/meaning within the current vocabulary." +
      "Abbreviations are not allowed ('Value added tax' instead of 'VAT'). The whole label text " +
      "is written in lower case. Label should not be changed, as its change might impact " +
      "meaning of data described by this concept.",
    "term.definition.help":
      "(Optional) text describing the concept meaning. The definition unambiguously describes " +
      "concept meaning. If a concept is defined in a document, its definition is precise quotation of the respective part " +
      "of the document. Definition is used for full specification of concept meaning (e.g. 'Man' can be defined as 'a male person'). " +
      "Definition is always unique and cannot be combined from multiple sources.",
    "term.comment.help":
      "(Optional) non-definitorial text clarifying the meaning of the term.",
    "term.edit.property": "Edit {property}",
    "term.exactMatches.help":
      "(Optional) term exactly matching the meaning of the current term. It serves to map the term to another one from a different vocabulary.",
    "term.parent.help":
      "(Optional) broader term. It is used to model relationships to broader terms " +
      "(e.g. Church -> Building), types of instances (e.g. St. Paul's -> Cathedral), or parthood relationships (e.g. Handle -> Door).",
    "term.types.help":
      "(Optional) character of the term itself. Terms can be " +
      " either types or individuals. An example of a type is 'Person', an example of an individual " +
      "(instance of this type) is 'John Doe'. Individuals can be either 'Objects', 'Aspects', 'Relators', or " +
      "'Events'. Types are partitioned anologously - 'Object types', 'Aspect types', 'Relator types', 'Event types'. " +
      "An 'Object' (e.g. particular car, person, document) represents an independent entity which changes over time " +
      "(e.g. 'New York City', 'John Doe', 'Legal act no. 125/1995'). An 'Aspect' characterizes an 'Object' " +
      "(e.g. 'color of hair of John Doe') and is dependent on it. A 'Relator' represents a relation between two " +
      "(or more) 'objects' (e.g. Marriage of John and Claire) and is dependent on them. An 'Event' " +
      "(e.g. 'Olympics 1996 in Atlanta') denotes an entity which does not change over time and which has " +
      "already passed ('Olympics 2022' are not an 'Event' until they are over). Types represent groups/categories " +
      "of terms - 'Car' is an 'Object type'; 'Hair color' is an 'Aspect type'; 'Marriage' is a 'Relator type' and " +
      "'Already finished Olympic games' is an 'Event type'. If you are not sure, use general 'Type' or 'Individual' " +
      "or leave this field blank.",
    "term.source.help":
      "(Optional) reference to the origin of the term definition. It might refer to a particular " +
      "law section, or paragraph.",
    "term.metadata.definition": "Definition",
    "term.metadata.definition.text": "Text",
    "term.metadata.definitionSource": "Document",
    "term.metadata.definitionSource.title":
      "The source of the definition of this term",
    "term.metadata.definitionSource.goto": "See in the document",
    "term.metadata.definitionSource.goto.tooltip":
      "Go to definition source in the corresponding document",
    "term.metadata.relationships": "Relationships",
    "term.metadata.exactMatches": "Exact matches",
    "term.metadata.comment": "Scope note",
    "term.metadata.parent": "Parent terms",
    "term.metadata.subTerms": "Sub terms",
    "term.metadata.types": "Type",
    "term.metadata.source": "Source",
    "term.metadata.altLabels.label": "Synonyms",
    "term.metadata.altLabels.help":
      "(Optional) synonyms of the label. Synonyms can be contextual - e.g. term " +
      "named 'Organization address' can have a synonym 'Address', which is used in a specific context only " +
      "(e.g. in a form gathering information about an organization). ",
    "term.metadata.hiddenLabels.label": "Search strings",
    "term.metadata.hiddenLabels.help":
      "(Optional) search strings, which are not meant for visual presentation of terms and" +
      " serve mainly for search engines. Search strings do not need to be (contextual) synonyms to the label. E.g. " +
      "a term with label 'potato' can have search string 'spud'. ",
    "term.metadata.status": "State",
    "term.updated.message": "Term successfully updated.",
    "term.updated.error.message": "Failed to update term.",
    "term.created.error.iriNotInVocabularyNamespace":
      'The provided identifier does not belong to the vocabulary namespace: "{namespace}"',
    "term.metadata.labelExists.message":
      'Term with label "{label}" already exists in this vocabulary',
    "term.metadata.multipleSources.message":
      "Term has multiple sources. Upon save, only the current value will be saved and the remaining will be deleted.",
    "term.metadata.source.add.placeholder": "Add source",
    "term.metadata.subterm.link": "View detail of this term",
    "term.metadata.related.title": "Related terms",
    "term.metadata.related.help":
      "(Optional) related term (without being specific about the type of relationship). " +
      "It can be a term from the current vocabulary, or another vocabulary. For example, 'car' is related to 'driver'. " +
      "Do not pick a term which is already selected as a 'parent term', or an 'exact match'.",
    "term.metadata.vocabulary.tooltip": "Vocabulary this term belongs to",
    "term.metadata.collection.tooltip": "Collections this term belongs to",
    "term.metadata.collection.add.title": "Add term to a collection",
    "term.metadata.related.tab.title": "More related terms",
    "term.metadata.related.ontologically": "Ontologically",
    "term.metadata.related.definitionally": "Definitionally",
    "term.metadata.related.definitionally.targeting":
      "Terms that occurred in the definition of this term",
    "term.metadata.related.definitionally.of":
      "Terms in whose definition this term appeared",
    "term.metadata.related.ontologically.tooltip":
      "Terms which are related to this term via selected ontological relationships.",
    "term.metadata.related.definitionally.tooltip":
      "Terms which are related to this term via definition.",
    "term.metadata.related.definitionally.suggested":
      "Occurrence has been identified by an automatic analysis of the definition text and has not been approved",
    "term.metadata.comments.public.title": "Public discussion",
    "term.metadata.status.help":
      "Term state represents various phases of the term's lifecycle, from its inception to its possible retirement (for instance because it has been replaced by a different term).",
    "term.metadata.status.terminal.help":
      "Term is in a terminal state which means it should not be used anymore.",
    "term.metadata.notation.label": "Notation",
    "term.metadata.notation.help":
      "(Optional) A notation is a string of characters such as 'UBA' or 'L2-3' used to uniquely identify a term within the scope of a given glossary. " +
      "A notation is different from a lexical label in that a notation is not normally recognizable as a word or sequence of words in any natural language.",
    "term.metadata.example.label": "Example",
    "term.metadata.example.help":
      "(Optional) Supplies an example of the use of a concept.",
    "term.metadata.types.select.placeholder": "Select type",
    "term.metadata.validation.title": "Validation",
    "term.metadata.validation.empty": "The term does not have any issues.",
    "term.metadata.relationshipAnnotation": "Relationship annotations",
    "term.metadata.relationshipAnnotation.save.success":
      "Term relationship annotation successfully saved",
    "term.metadata.relationshipAnnotation.skosCollection.invalid":
      "Relationship between terms from different vocabularies cannot be annotated by a SKOS collection.",
    "term.metadata.annotatedRelationships": "Annotated relationships",
    "term.metadata.annotatedRelationships.help":
      "Term relationships annotated by this term",
    "term.metadata.annotatedRelationships.empty":
      "Term is not used to annotated any term relationships.",
    "term.removed.message": "Term successfully removed.",
    "term.badge.score.tooltip":
      "The score of this term is {score}%. Click to see the validation results",
    "term.badge.no-score.tooltip": "There is no available score for this term",
    "term.largeValueList.closed":
      "Attribute has more than {threshold} values. Click here to show them.",
    "term.largeValueList.open":
      "Attribute has more than {threshold} values. Click here to hide them.",
    "term.migrate.iri.title": "Change identifier of the term",
    "term.migrate.iri.confirmLabel": "To confirm, enter the name of the term",

    "glossary.title": "Terms",
    "glossary.termCount.tooltip":
      "Number of terms in the vocabulary (excluding imported vocabularies)",
    "glossary.new": "New term",
    "glossary.select.placeholder": "Start typing to filter terms by label",
    "glossary.excludeImported": "Include imported",
    "glossary.excludeImported.help":
      "Terms from imported vocabularies are hidden in this view, click to show them.",
    "glossary.includeImported": "Include imported",
    "glossary.includeImported.help":
      "Terms from imported vocabularies are shown in this view, click to hide them.",
    "glossary.importedIncluded": "with imported",
    "glossary.importedExcluded": "without imported",
    "glossary.importedTerm.tooltip": "Imported from vocabulary",
    "glossary.showAll": "Show all",
    "glossary.limitToRelated": "Limit to related",
    "glossary.limitToRelated.help":
      "Show only terms that are from related vocabularies",
    "glossary.showAll.help": "Show all terms",
    "glossary.showTerminal": "Include terminal",
    "glossary.showNonTerminal": "Only active",
    "glossary.showTerminal.help":
      "Displays also terms in a terminal state. Such terms should not be used anymore.",
    "glossary.showNonTerminal.help":
      "Displays only active terms (in non-terminal states).",
    "glossary.showTreeList": "Tree structure",
    "glossary.showTreeList.help":
      "Terms are displayed in a tree structure that shows the hierarchical relationships between terms.",
    "glossary.showFlatList": "Flat list",
    "glossary.showFlatList.help":
      "Terms are displayed in a flat list that does not show the hierarchical relationships between terms.",
    "glossary.table.filter.placeholder": "Filter terms",
    "glossary.table.columns.button": "Columns",
    "glossary.table.column.label": "Label",
    "glossary.table.column.status": "State",
    "glossary.table.column.vocabulary": "Vocabulary",
    "glossary.table.column.notation": "Notation",
    "glossary.table.column.definition": "Definition",
    "glossary.table.openTerm": "Open term detail",
    "glossary.table.empty": "No terms found.",
    "glossary.table.loadError": "Unable to load terms.",
    "glossary.table.total": "{count, number} terms",
    "glossary.table.loaded": "Displayed: {count, number}",
    "glossary.table.loadingMore": "Loading more terms...",
    "glossary.table.cell.expand": "Expand cell",
    "glossary.table.cell.collapse": "Collapse cell",
    "glossary.table.endReached": "All terms loaded.",
    "glossary.table.workspace.title": "Sheet view",
    "glossary.table.workspace.breadcrumb": "Sheet view",
    "glossary.table.workspace.open": "Open sheet view",
    "glossary.table.workspace.open.help":
      "Open the dedicated sheet view for bulk updates and metadata overview.",
    "glossary.table.filters.clear": "Clear filters",
    "glossary.table.workspace.back": "Back to vocabulary",
    "glossary.table.workspace.back.help": "Return to vocabulary detail view.",
    "glossary.table.fontSize": "Font size",
    "glossary.unusedTerm.tooltip": "Term not occurring in a document",
    "glossary.createTerm": "Create new term",
    "glossary.createTerm.tooltip": "Create new vocabulary's term",
    "glossary.createTerm.breadcrumb": "Create term",
    "glossary.form.header": "Create Term",
    "glossary.form.tooltipLabel": "Didn't find your term? Create new one.",
    "glossary.form.field.parent": "Parent term",
    "glossary.form.field.source": "Term source",
    "glossary.form.field.type": "Term type",
    "glossary.form.button.addType": "Add term type",
    "glossary.form.button.removeType": "Remove term type",
    "glossary.form.button.submit": "Create",
    "glossary.form.button.submitAndGoToNewTerm": "Create and Start New",
    "glossary.form.button.cancel": "Cancel",

    "glossary.form.validation.validateLengthMin5":
      "Field must be at least 5 characters",
    "glossary.form.validation.validateLengthMin3":
      "Field must be at least 3 characters",
    "glossary.form.validation.validateNotSameAsParent":
      "Child option cannot be same as parent option",

    "file.text-analysis.finished.message":
      "Text analysis successfully finished.",
    "file.text-analysis.failed": "Text analysis failed: {message}",
    "file.metadata.startTextAnalysis": "Start text analysis",
    "file.metadata.startTextAnalysis.text": "Analyze",
    "file.metadata.startTextAnalysis.vocabularySelect.title":
      "Select vocabulary for automatic text analysis",
    "file.content.upload.success":
      'Content of file "{fileName}" successfully uploaded.',
    "file.annotate.selectVocabulary":
      "Unable to determine vocabulary for annotating this file. Please, select one...",
    "file.upload": "Upload",
    "file.upload.hint":
      "Maximum file size: {maxUploadFileSize}. To use the file for term extraction, it must be in UTF-8 or a valid MS Excel file.",
    "file.upload.size.exceeded": "File is too large.",
    "file.language": "File content language",

    "dataset.license": "License",
    "dataset.format": "Format",

    "statistics.vocabulary.count": "Vocabulary Count",
    "statistics.term.count": "Term Count",
    "statistics.user.count": "User Count",
    "statistics.notFilled": "Not Filled",
    "statistics.types.frequency": "Term Types",
    "statistics.types.frequency.empty":
      "There is no vocabulary or existing vocabularies contain no terms. Use left sidebar actions to create some.",

    "fullscreen.exit": "Exit fullscreen",
    "fullscreen.enter": "Enter fullscreen",

    "search.title": "Search",
    "search.tab.dashboard": "Dashboard",
    "search.reset": "Reset search",
    "search.results.title": 'Results for "{searchString}"',
    "search.no-results": "No results found.",
    "search.noMoreResults": "No more results available.",
    "search.results.countInfo":
      "Found {count, plural, one {# match} other {# matches}} matching the specified criteria.",
    "search.results.countInfo.noFts":
      "Found {count, plural, one {# asset} other {# assets}} matching the specified criteria.",
    "search.results.table.label": "Label",
    "search.results.table.label.tooltip": "Open asset detail",
    "search.results.table.match": "Match",
    "search.results.table.score": "Match score",
    "search.results.field": "Match found in attribute:",
    "search.results.field.label": "Label",
    "search.results.field.comment": "Comment",
    "search.results.field.definition": "Definition",
    "search.results.vocabulary.from": "from",
    "search.faceted.matchType.exact": "Exact match",
    "search.faceted.matchType.substring": "Substring",
    "search.faceted.no-results":
      "No more results found for the specified parameters.",
    "search.faceted.relationshipAnnotation": "Relationship annotated by term",
    "search.target.both": "All",
    "search.target.terms": "Terms",
    "search.target.vocabularies": "Vocabularies",
    "search.advanced.show": "Show advanced filters",
    "search.advanced.hide": "Hide advanced filters",
    "search.advanced.clear": "Clear filters",
    "search.help": "Enter a search query above to start searching.",
    "search.no-value": "No value",
    "search.no-value.checkbox.hint":
      "Unchecked - false; Checked - true; Indeterminate - no value",

    "profile.first.name": "First name",
    "profile.last.name": "Last name",
    "profile.legend.invalid.name": "Field must be at least 1 character",
    "profile.updated.message": "Profile successfully updated",
    "profile.change-password": "Change Password",

    "profile.pat.title": "Personal access tokens",
    "profile.pat.created": "Created",
    "profile.pat.lastUsed": "Last used",
    "profile.pat.expiration": "Valid until",
    "profile.pat.noTokens": "No personal access token has been created yet.",
    "profile.pat.action.create.title": "Create new personal access token",
    "profile.pat.action.remove.title":
      "Deletes and invalidates the personal access token",
    "profile.pat.action.noExpiration": "Remove the expiration",
    "profile.pat.error.invalidDate": "Invalid date!",
    "profile.pat.error.notFuture": "The expiration date must be in the future!",
    "profile.pat.success.created": "Personal access token created",
    "profile.pat.delete.confirm":
      "Are you sure you want to remove the personal access token?",
    "profile.pat.delete.confirm.description":
      "The token will be invalidated and can no longer be used. This action is irreversible!",

    "change-password.current.password": "Current password",
    "change-password.new.password": "New password",
    "change-password.confirm.password": "Confirm password",
    "change-password.updated.message": "Password successfully updated",
    "change-password.passwords.differ.tooltip":
      "Old password and new password should not be same.",

    annotator: "Annotator",
    "annotator.content.loading": "Loading file content...",
    "annotator.download.thisFile": "This file",
    "annotator.download.original": "Original",
    "annotator.download.withoutUnconfirmed": "Without unconfirmed occurrences",
    "annotator.vocabulary": "Uses terms from vocabulary",
    "annotator.selectionPurpose.dialog.title":
      "What do you want to do with the selected text?",
    "annotator.selectionPurpose.create": "Create term",
    "annotator.selectionPurpose.occurrence": "Mark term occurrence",
    "annotator.selectionPurpose.definition": "Mark term definition",
    "annotator.createTerm.button": "New",
    "annotator.createTerm.selectDefinition": "Select definition",
    "annotator.createTerm.selectDefinition.tooltip":
      "Hide this dialog and select term definition in text",
    "annotator.createTerm.selectDefinition.message":
      "Select definition of the new term in text.",
    "annotator.setTermDefinitionSource.success":
      'Definition source of term "{term}" successfully set.',
    "annotator.setTermDefinitionSource.error.exists":
      'Term "{term}" already has a definition source.',
    "annotator.setTermDefinition.title": 'Select definition of term "{term}"',
    "annotator.findAnnotation.error": "Unable to highlight annotation.",
    "annotator.tutorial.title": "Tutorial",
    "annotator.tutorial.tooltip":
      "View a page with tutorial on how to use the annotator",
    "annotator.highlight.button.label": "Find",
    "annotator.highlight.button.active.tooltip":
      'Highlighting occurrences of term "{term}"',
    "annotator.highlight.button.inactive.tooltip":
      "No term selected for highlighting",
    "annotator.highlight.selector.title": "Find occurrences of term",
    "annotator.highlight.selector.label":
      "Select term whose occurrences to highlight",
    "annotator.highlight.countInfo":
      "Found {count, plural, one {# occurrence} other {# occurrences}} in this document.",
    "annotator.legend.annotationHidingHint":
      "You can show/hide the term occurrence highlighting by clicking on the legend item.",
    "annotator.legend.activeFilter.tooltip":
      "Some highlighted occurrences of terms are hidden.",

    "annotation.form.suggested-occurrence.message":
      "Phrase is not assigned to a vocabulary term.",
    "annotation.form.invalid-occurrence.message":
      'Term "{term}" not found in vocabulary.',
    "annotation.form.assigned-occurrence.termInfoLabel": "Term info : ",
    "annotation.term.assigned-occurrence.termLabel": "Assigned term : ",
    "annotation.term.occurrence.scoreLabel": "Score:",
    "annotation.term.select.placeholder":
      "Start typing to search for relevant terms",
    "annotation.confirm": "Confirm suggestion of term occurrence",
    "annotation.save": "Save term occurrence",
    "annotation.edit": "Edit term occurrence",
    "annotation.remove": "Remove term occurrence",
    "annotation.close": "Close",
    "annotation.occurrence.title": "Term occurrence",

    "annotation.definition.title": "Source of definition of term",
    "annotation.definition.term": "Term:",
    "annotation.definition.definition": "Definition:",
    "annotation.definition.exists.message":
      'The term "{term}" already has a definition. You can compare the new definition with the original below and edit it.',
    "annotation.definition.original": "Original definition",
    "annotation.definition.new": "New definition",

    "annotator.legend.title": "Legend",
    "annotator.legend.confirmed.unknown.term": "Occurrence of an unknown term",
    "annotator.legend.confirmed.unknown.term.tooltip":
      "Term occurrence was created or accepted by a user but not assigned any vocabulary term, yet.",
    "annotator.legend.confirmed.existing.term":
      "Occurrence of an existing term",
    "annotator.legend.confirmed.existing.term.tooltip":
      "Occurrence of a known term was created or accepted by a user.",
    "annotator.legend.proposed.unknown.term":
      "Proposed occurrence of an new term",
    "annotator.legend.proposed.unknown.term.tooltip":
      "Occurrence of a possible new term was identified by the text analysis service but not accepter by a user, yet.",
    "annotator.legend.proposed.existing.term":
      "Proposed occurrence of an existing term",
    "annotator.legend.proposed.existing.term.tooltip":
      "Occurrence of a known term was identified by the text analysis service.",
    "annotator.legend.definition.pending": "Definition of an unknown term",
    "annotator.legend.definition.pending.tooltip":
      "Term definition was marked by a user but not assigned to any vocabulary term, yet.",
    "annotator.legend.definition": "Term definition",
    "annotator.legend.definition.tooltip":
      "Definition of a known term created by a user.",
    "annotator.unknown.unauthorized": "Term not selected.",

    "message.welcome": "Welcome to TermIt!",
    "link.external.title": "{url} - open in a new browser tab",
    "properties.edit.title": "Other properties",
    "properties.empty": "There are no additional properties here.",
    "properties.edit.remove": "Remove this property value",
    "properties.edit.remove.text": "Remove",
    "properties.edit.property": "Property",
    "properties.edit.property.select.placeholder": "Select property",
    "properties.edit.value": "Value",
    "properties.edit.add.title": "Add property value",
    "properties.edit.add.text": "Add",
    "properties.edit.new": "Create property",
    "properties.edit.new.iri": "Identifier",
    "properties.edit.new.label": "Label",
    "properties.edit.new.comment": "Comment",
    "properties.edit.new.success": "New attribute successfully created.",

    "type.asset": "Asset",
    "type.term": "Term",
    "type.term.relationship": "Term relationship",
    "type.vocabulary": "Vocabulary",
    "type.resource": "Resource",
    "type.document": "Document",
    "type.file": "File",
    "type.dataset": "Dataset",
    "type.document.vocabulary": "Document vocabulary",
    "type.user": "User",
    "type.usergroup": "User group",
    "type.userrole": "User role",
    "type.collection": "Collection",
    "datatype.string": "String (without language)",
    "datatype.langString": "Multilingual string",
    "datatype.integer": "Integer",
    "datatype.resource": "Resource (IRI/URI/URL)",

    "log-viewer.title": "Error log",
    "log-viewer.timestamp": "Timestamp",
    "log-viewer.error": "Error",
    "log-viewer.clear": "Clear log",

    "error.vocabulary.update.imports.danglingTermReferences":
      "Cannot remove vocabulary import(s), there are still references between terms from this vocabulary and the imported one (or one of its imports).",
    "error.file.maxUploadSizeExceeded":
      "The file could not be uploaded because it exceeds the configured maximum file size limit.",
    "error.term.state.terminal.liveChildren":
      "Cannot set term state to a terminal when it has at least one sub term in non-terminal state.",
    "error.vocabulary.import.skos.missingLabel":
      "Unable to import vocabulary, term {term} does not have a label.",
    "error.vocabulary.import.skos.missingLanguageTag":
      "Unable to import vocabulary, property {property} of term {term} does not have a language tag.",
    "error.vocabulary.import.excel.duplicateIdentifier":
      "The Excel file contains multiple terms with the same identifier.",
    "error.vocabulary.import.excel.duplicateLabel":
      "The Excel file contains multiple terms with the same label: {label}",
    "error.vocabulary.import.excel.labelWithDifferentIdentifierExists":
      'Vocabulary already contains a term with label "{label}" with a different identifier than the imported one. Existing identifier: {existingUri}',
    "error.vocabulary.import.excel.externalParentUnrelatedVocabulary":
      "Term {label} references a broader term with IRI <{referencedIri}> which belongs to a vocabulary unrelated to the imported one.",
    "error.term.remove.annotationsExist":
      "Cannot delete the term. It is used for annotating resources or terms:  {resources}",
    "error.term.remove.hasSubTerms":
      "Cannot delete the term. It is a parent of other terms: {subTerms}",
    "error.term.remove.relationshipsExist":
      "The term cannot be removed because it is linked to other objects!",

    "error.invalidUriCharacter":
      'Invalid identifier: "{uri}", unexpected character "{char}" at {index}.',
    "error.invalidIdentifier": 'Invalid identifier: "{uri}"',

    "error.annotation.file.unsupportedLanguage":
      "Text analysis service does not support the language of this file.",
    "error.annotation.term.unsupportedLanguage":
      "Text analysis service does not support the language of this term's definition.",

    "error.customAttribute.conflict.domainRange":
      "A custom attribute with the same identifier already exists with a different {property, select, domain {domain} range {range} other {value of {property}}}.",
    "error.customAttribute.conflict.label":
      'A custom attribute wit label "{label}" already exists.',

    "history.label": "Change history",
    "history.loading": "Loading history...",
    "history.empty": "The recorded history of this asset is empty.",
    "history.whenwho": "Origin",
    "history.type": "Type",
    "history.type.persist": "Creation",
    "history.type.update": "Update",
    "history.type.delete": "Deletion",
    "history.type.identifierChange": "Identifier change",
    "history.changedAttribute": "Attribute",
    "history.originalValue": "Original value",
    "history.newValue": "New value",
    "history.rollback": "Roll back change",
    "history.rollback.success": "The change was rolled back successfully.",
    "history.rollback.failure": "The change could not be rolled back.",

    "changefrequency.label": "Activity",

    "tooltip.copy-iri": "Copy IRI",
    "tooltip.copied": "Copied!",

    "table.filter.text.placeholder": "Filter {count} records...",
    "table.filter.select.all": "All",
    "table.sort.tooltip": "Sort items",
    "table.paging.first.tooltip": "Go to the first page",
    "table.paging.previous.tooltip": "Go to the previous page",
    "table.paging.next.tooltip": "Go to the next page",
    "table.paging.last.tooltip": "Go to the last page",
    "table.paging.pageSize.select": "Show {pageSize} items per page",
    "table.paging.pageSize.select.all": "Show all items",

    "stringlistedit.button.add": "Add",
    "stringlistedit.button.add.tooltip":
      "Click to add the entered value to the list",
    "stringlistedit.button.remove": "Remove",
    "stringlistedit.button.remove.tooltip": "Remove value",

    "public.nav.user": "User not logged in. Click to log in.",
    "public.dashboard.title": "Welcome to TermIt!",
    "public.dashboard.intro":
      "TermIt is an easy-to-use vocabulary manager and terminology editor.",
    "public.dashboard.actions.login": "Log in",
    "public.dashboard.actions.register": "Create account",
    "public.dashboard.actions.vocabularies": "Browse vocabularies and terms",

    "comments.title": "Comments",
    "comments.create.placeholder": "Type your comment...",
    "comments.create.submit.title": "Submit",
    "comments.list.empty": "No comments, yet.",
    "comments.comment.like": "Like this comment",
    "comments.comment.like.on": "Don't like any more",
    "comments.comment.dislike": "Dislike this comment",
    "comments.comment.dislike.on": "Cancel reaction",
    "comments.comment.edited": "Edited",

    "validation.message.tooltip":
      "This is a quality validation result. The form can be submitted even if it has quality issues.",

    "snapshots.title": "Snapshot history",
    "snapshots.created": "Snapshot created",
    "snapshots.show": "Show snapshot",
    "snapshots.empty": "No previous snapshots found.",
    "snapshot.message":
      "This { type } is a snapshot and is read only. Click to view the current version.",
    "snapshot.remove.confirm.title": "Remove snapshot?",
    "snapshot.remove.confirm.text.no-related":
      "Are you sure you want to remove this snapshot?",
    "snapshot.remove.confirm.text":
      "Are you sure you want to remove this snapshot? This action will remove {count, plural, one {# related snapshot} " +
      "other {# related snapshots}}.",
    "snapshot.label.short": "snapshot from",

    "auth.action.unauthorized": "You have insufficient rights for this action.",
    "auth.view.unauthorized": "You have insufficient rights to view this.",
    "auth.notEditable.message.readOnly": "This { type } is read only.",

    "longrunningtasks.description": "The system is currently running:",
    "longrunningtasks.state.done": "Completed",
    "longrunningtasks.state.pending": "Pending",
    "longrunningtasks.state.running": "Running",
    "longrunningtasks.name.termDefinitionAnalysis":
      "Analysis of a term definition",
    "longrunningtasks.name.allTermsVocabularyAnalysis":
      "Analysis of terms in a vocabulary",
    "longrunningtasks.name.allVocabulariesAnalysis":
      "Analysis of all vocabularies",
    "longrunningtasks.name.fileAnalysis": "Analysis of a file",
    "longrunningtasks.name.vocabularyValidation": "Vocabulary validation",
    "longrunningtasks.name.documentAnnotationGeneration":
      "Generation of a file annotations",
    "longrunningtasks.name.restoreBackup": "Backup restoration",
    "longrunningtasks.name.migration.identifier": "Resource identifier change",

    "collections.title": "Collections",
    "collections.navigate.to.list":
      "Go to the list of all collections in the vocabulary",
    "collections.empty": "There are no collections in this vocabulary.",
    "collection.create": "New collection",
    "collection.title": "Collection",
    "collection.description": "Description",
    "collection.iri.help":
      "Collection identifier in the form of Internationalized Resource Identifier (IRI). It will be " +
      "generated automatically based on the specified title, but you can adjust it manually. " +
      "The identifier cannot be changed for existing collections.",
    "collection.remove.description":
      'Are you sure you want to permanently remove collection "{label}"?',
    "collection.remove.confirm":
      "To confirm the deletion of the collection, enter its label",
    "collection.ordered": "Ordered collection",
    "collection.ordered.toggle.description":
      "Members of an ordered collection are kept in a defined order.",
    "collection.ordered.toggle.dialog.title": "Changing collection order",
    "collection.ordered.toggle.dialog.description.toOrdered":
      "Are you sure you want to change the type of the collection to Ordered? Members of the collection will be initially sorted by their identifier.",
    "collection.ordered.toggle.dialog.description.toUnordered":
      "Are you sure you want to change the type of the collection to Unordered? The current order of members will be lost!",
    "collection.members": "Members",
    "collection.members.add": "Add member",
    "collection.members.add.title": "Add collection member",
    "collection.members.add.description":
      "Select a collection or term that should be added to the collection.",
    "collection.members.empty": "There are no members in this collection.",
    "collection.members.noMatch":
      "There are no members matching the searched label in this collection.",
    "collection.members.remove": "Remove member",
    "collection.members.remove.title": "Remove member from this collection",
    "collection.members.remove.description":
      'Are you sure you want to remove the member "{label}" from the collection?',
    "collection.snapshot.message":
      "This collection is a snapshot and is read only. Click to view the current version.",
    "collection.migrate.iri.title": "Change identifier of the collection",
    "collection.migrate.iri.confirmLabel":
      "To confirm, enter the name of the collection",

    "boolean.true": "True",
    "boolean.false": "False",
    "boolean.none": "No value",
  },
};

export default en;
