from . import __version__ as app_version

app_name = "beansnseeds"
app_title = "Beansnseeds"
app_publisher = "sammish"
app_description = "beansnseeds"
app_icon = "octicon octicon-file-directory"
app_color = "grey"
app_email = "sammish.thundiyil@gmail.com"
app_license = "MIT"

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/beansnseeds/css/beansnseeds.css"
# app_include_js = "/assets/beansnseeds/js/beansnseeds.js"

# include js, css files in header of web template
# web_include_css = "/assets/beansnseeds/css/beansnseeds.css"
# web_include_js = "/assets/beansnseeds/js/beansnseeds.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "beansnseeds/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
doctype_js = {"Sales Invoice" : "public/js/sales_invoice.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Home Pages
# ----------

# application home page (will override Website Settings)
# public website: beansnseeds/www/index.html
home_page = "index"

# website user home page (by Role)
# role_home_page = {
#	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Installation
# ------------

# before_install = "beansnseeds.install.before_install"
# after_install = "beansnseeds.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "beansnseeds.uninstall.before_uninstall"
# after_uninstall = "beansnseeds.uninstall.after_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "beansnseeds.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
#	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"beansnseeds.tasks.all"
# 	],
# 	"daily": [
# 		"beansnseeds.tasks.daily"
# 	],
# 	"hourly": [
# 		"beansnseeds.tasks.hourly"
# 	],
# 	"weekly": [
# 		"beansnseeds.tasks.weekly"
# 	]
# 	"monthly": [
# 		"beansnseeds.tasks.monthly"
# 	]
# }

# Testing
# -------

# before_tests = "beansnseeds.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "beansnseeds.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "beansnseeds.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]


# User Data Protection
# --------------------

user_data_fields = [
	{
		"doctype": "{doctype_1}",
		"filter_by": "{filter_by}",
		"redact_fields": ["{field_1}", "{field_2}"],
		"partial": 1,
	},
	{
		"doctype": "{doctype_2}",
		"filter_by": "{filter_by}",
		"partial": 1,
	},
	{
		"doctype": "{doctype_3}",
		"strict": False,
	},
	{
		"doctype": "{doctype_4}"
	}
]

# Authentication and authorization
# --------------------------------
fixtures = [
    {
        "doctype": "Custom Field",
        "filters": [
            [
                "name",
                "in",
                [
                    "Payment Entry-sales_person",
					"Sales Invoice-custom_unpaid_amount"
                ]
            ]
        ]
    }
]
report_override_html = {
	"Accounts Receivable": "overrides/reports/html/accounts_receivable.html",
}
report_override = {
	"Accounts Receivable": "beansnseeds.overrides.reports.account_receivable.execute"
}
report_override_js = {
	"Accounts Receivable": "overrides/reports/js/accounts_receivable.js",
}

override_whitelisted_methods = {
	"frappe.desk.query_report.get_script": "beansnseeds.overrides.report.get_script",
}
# auth_hooks = [
# 	"beansnseeds.auth.validate"
# ]

# Translation
# --------------------------------

# Make link fields search translated document names for these DocTypes
# Recommended only for DocTypes which have limited documents with untranslated names
# For example: Role, Gender, etc.
# translated_search_doctypes = []


