<%@include file="/init.jsp"%>

<%@ page import="javax.portlet.RenderResponse"%>
<%
long studentId = ParamUtil.getLong(request, "studentId");
Student student = StudentLocalServiceUtil.fetchStudent(studentId);
%>
<aui:a href="<%=renderResponse.createRenderURL().toString()%>"></aui:a>
<portlet:actionURL name="updateStudent" var="updateStudentURL" />
<aui:form action="${updateStudentURL}" method="post">
	<aui:input type="hidden" name="studentId"
		value="<%=student.getStudentId()%>" />
	<aui:input name="name" label="Name" value="<%=student.getName()%>" />
	<aui:input name="email" label="Email" value="<%=student.getEmail()%>" />
	<aui:button type="submit" value="Update" />
</aui:form>