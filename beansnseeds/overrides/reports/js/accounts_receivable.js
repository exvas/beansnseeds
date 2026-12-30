// Copyright (c) 2023, Wahni IT Solutions and contributors
// For license information, please see license.txt

// ERPNext 16's own Accounts Receivable script, with what the statement of accounts (accounts_receivable.html)
// needs added: hidden filters for the customer's and the company's details. Look for "beansnseeds".

frappe.provide("erpnext.utils");

frappe.query_reports["Accounts Receivable"] = {
	filters: [
		{
			fieldname: "company",
			label: __("Company"),
			fieldtype: "Link",
			options: "Company",
			reqd: 1,
			default: frappe.defaults.get_user_default("Company"),
			on_change: () => {
				beansnseeds_set_company_details();
				frappe.query_report.refresh();
			},
		},
		...beansnseeds_hidden_filters(),
		{
			fieldname: "report_date",
			label: __("Report Date"),
			fieldtype: "Date",
			default: frappe.datetime.get_today(),
		},
		{
			fieldname: "finance_book",
			label: __("Finance Book"),
			fieldtype: "Link",
			options: "Finance Book",
		},
		{
			fieldname: "cost_center",
			label: __("Cost Center"),
			fieldtype: "MultiSelectList",
			get_data: function (txt) {
				return erpnext.utils.get_link_options("Cost Center", txt, {
					company: frappe.query_report.get_filter_value("company"),
				});
			},
			options: "Cost Center",
		},
		{
			fieldname: "project",
			label: __("Project"),
			fieldtype: "MultiSelectList",
			options: "Project",
			get_data: function (txt) {
				return erpnext.utils.get_link_options("Project", txt, {
					company: frappe.query_report.get_filter_value("company"),
				});
			},
		},
		{
			fieldname: "party_type",
			label: __("Party Type"),
			fieldtype: "Autocomplete",
			options: get_party_type_options(),
			on_change: function () {
				frappe.query_report.set_filter_value("party", "");
				frappe.query_report.toggle_filter_display(
					"customer_group",
					frappe.query_report.get_filter_value("party_type") !== "Customer"
				);
			},
		},
		{
			fieldname: "party",
			label: __("Party"),
			fieldtype: "MultiSelectList",
			options: "party_type",
			get_data: function (txt) {
				if (!frappe.query_report.filters) return;

				let party_type = frappe.query_report.get_filter_value("party_type");
				if (!party_type) return;

				return erpnext.utils.get_link_options(party_type, txt);
			},
			on_change: () => {
				beansnseeds_set_customer_details();
				frappe.query_report.refresh();
			},
		},
		{
			fieldname: "party_account",
			label: __("Receivable Account"),
			fieldtype: "Link",
			options: "Account",
			get_query: () => {
				var company = frappe.query_report.get_filter_value("company");
				return {
					filters: {
						company: company,
						account_type: "Receivable",
						is_group: 0,
					},
				};
			},
		},
		{
			fieldname: "ageing_based_on",
			label: __("Ageing Based On"),
			fieldtype: "Select",
			options: "Posting Date\nDue Date",
			default: "Due Date",
		},
		{
			fieldname: "age_as_on",
			label: __("Age as on"),
			fieldtype: "Select",
			options: "Report Date\nToday",
			default: "Report Date",
		},
		{
			fieldname: "range",
			label: __("Ageing Range"),
			fieldtype: "Data",
			default: "30, 60, 90, 120",
		},
		{
			fieldname: "customer_group",
			label: __("Customer Group"),
			fieldtype: "MultiSelectList",
			options: "Customer Group",
			get_data: function (txt) {
				return erpnext.utils.get_link_options("Customer Group", txt);
			},
		},
		{
			fieldname: "payment_terms_template",
			label: __("Payment Terms Template"),
			fieldtype: "Link",
			options: "Payment Terms Template",
		},
		{
			fieldname: "sales_partner",
			label: __("Sales Partner"),
			fieldtype: "Link",
			options: "Sales Partner",
		},
		{
			fieldname: "sales_person",
			label: __("Sales Person"),
			fieldtype: "Link",
			options: "Sales Person",
		},
		{
			fieldname: "territory",
			label: __("Territory"),
			fieldtype: "MultiSelectList",
			options: "Territory",
			get_data: function (txt) {
				return erpnext.utils.get_link_options("Territory", txt);
			},
		},
		{
			fieldname: "group_by_party",
			label: __("Group By Customer"),
			fieldtype: "Check",
		},
		{
			fieldname: "based_on_payment_terms",
			label: __("Based On Payment Terms"),
			fieldtype: "Check",
		},
		{
			fieldname: "show_future_payments",
			label: __("Show Future and Draft Payments"),
			fieldtype: "Check",
			default: 1, // beansnseeds: the statement prints the ageing table only with it
		},
		{
			fieldname: "show_delivery_notes",
			label: __("Show Linked Delivery Notes"),
			fieldtype: "Check",
		},
		{
			fieldname: "show_sales_person",
			label: __("Show Sales Person"),
			fieldtype: "Check",
		},
		{
			fieldname: "show_remarks",
			label: __("Show Remarks"),
			fieldtype: "Check",
		},
		{
			fieldname: "in_party_currency",
			label: __("In Party Currency"),
			fieldtype: "Check",
		},
		{
			fieldname: "for_revaluation_journals",
			label: __("Include Revaluation Journals"),
			fieldtype: "Check",
		},
		{
			fieldname: "ignore_accounts",
			label: __("Group by Voucher"),
			fieldtype: "Check",
		},
	],

	formatter: function (value, row, column, data, default_formatter) {
		value = default_formatter(value, row, column, data);
		if (data && data.bold) {
			value = value.bold();
		}
		return value;
	},

	onload: function (report) {
		report.page.add_inner_button(__("Accounts Receivable Summary"), function () {
			var filters = report.get_values();
			frappe.set_route("query-report", "Accounts Receivable Summary", { company: filters.company });
		});

		if (frappe.boot.sysdefaults.default_ageing_range) {
			report.set_filter_value("range", frappe.boot.sysdefaults.default_ageing_range);
		}
	},
};

erpnext.utils.add_dimensions("Accounts Receivable", 9);

function get_party_type_options() {
	let options = [];
	frappe.db
		.get_list("Party Type", { filters: { account_type: "Receivable" }, fields: ["name"] })
		.then((res) => {
			res.forEach((party_type) => {
				options.push(party_type.name);
			});
		});
	return options;
}

function beansnseeds_hidden_filters() {
	return [
		["company_address", __("Company Address"), "Data"],
		["customer_address", __("Customer Address"), "Data"],
		["tax_id", __("Tax Id"), "Data"],
		["customer_name", __("Customer Name"), "Data"],
		["payment_terms", __("Payment Terms"), "Data"],
		["credit_limit", __("Credit Limit"), "Currency"],
	].map(([fieldname, label, fieldtype]) => ({ fieldname, label, fieldtype, hidden: 1 }));
}

function beansnseeds_set_company_details() {
	const company = frappe.query_report.get_filter_value("company");
	if (!company) return;
	// a field of the customer's own site: without it the statement prints no bank details
	frappe.db
		.get_value("Company", company, "custom_bank_details_for_report")
		.then((r) => {
			const value = (r.message || {}).custom_bank_details_for_report;
			frappe.query_report.set_filter_value("company_address", value || "");
		});
}

function beansnseeds_set_customer_details() {
	const report = frappe.query_report;
	const customer = (report.get_filter_value("party") || [])[0];
	if (!customer || report.get_filter_value("party_type") !== "Customer") {
		["customer_address", "tax_id", "customer_name", "payment_terms", "credit_limit"].forEach((f) =>
			report.set_filter_value(f, "")
		);
		return;
	}
	frappe.call({
		method: "beansnseeds.crud_events.party.get_party_details",
		args: { party: customer, party_type: "Customer" },
		callback: (r) => {
			const lines = Object.values(r.message || {}).filter((v) => v != null);
			report.set_filter_value("customer_address", lines.join(", "));
		},
	});
	frappe.db.get_value("Customer", customer, ["tax_id", "customer_name", "payment_terms"], (value) => {
		["tax_id", "customer_name", "payment_terms"].forEach((f) => report.set_filter_value(f, value[f] || ""));
	});
	frappe.db.get_value(
		"Customer Credit Limit",
		{ parent: customer, company: report.get_filter_value("company") },
		"credit_limit",
		(value) => report.set_filter_value("credit_limit", (value && value.credit_limit) || ""),
		"Customer"
	);
}
