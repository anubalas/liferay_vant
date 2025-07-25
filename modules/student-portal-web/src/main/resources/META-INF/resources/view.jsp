<%@ include file="/init.jsp"%>
<%@ page import="javax.portlet.ActionRequest"%>
<%@ page import="javax.portlet.PortletURL"%>
<%@ page import="javax.portlet.RenderResponse"%>

<portlet:actionURL name="addStudent" var="addStudentURL" />
<aui:form action="${addStudentURL}" method="post">
	<aui:input name="name" label="Name" value="" />
	<aui:input name="email" label="Email" value="" />
	<aui:button type="submit" value="Add Student" />
</aui:form>
<hr />
<h3>Student List</h3>

<table class="table table-bordered">
	<thead>
		<tr>
			<th>Student Name</th>
			<th>Email</th>
			<th>Actions</th>
		</tr>
	</thead>
	<tbody>
		<%
            List<Student> students = StudentLocalServiceUtil.getStudents(-1, -1);
            for (Student s : students) {
        %>

		<portlet:renderURL var="editUrl">
			<portlet:param name="mvcPath" value="/edit_student.jsp" />
			<portlet:param name="studentId"
				value="<%= String.valueOf(s.getStudentId()) %>" />
		</portlet:renderURL>

		<portlet:actionURL name="deleteStudent" var="deleteUrl">
			<portlet:param name="studentId"
				value="<%= String.valueOf(s.getStudentId()) %>" />
		</portlet:actionURL>
		<liferay-portlet:renderURL var="viewStudentUrl"
			portletName="student_detail_StudentDetailPortlet">
			<portlet:param name="studentId"
				value="<%= String.valueOf(s.getStudentId()) %>" />
		</liferay-portlet:renderURL>
		<tr>
			<td><%= s.getName() %></td>
			<td><%= s.getEmail() %></td>
			<td><a class="btn btn-sm btn-info" href="<%= viewStudentUrl %>">View</a>
				<a class="btn btn-sm btn-primary" href="<%= editUrl %>">Edit</a> <a
				class="btn btn-sm btn-danger" href="<%= deleteUrl %>"
				onclick="return confirm('Delete this student?')">Delete</a></td>
		</tr>

		<%
            }
        %>
	</tbody>
</table>
