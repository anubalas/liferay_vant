<%@ include file="/init.jsp" %>
 
<%
long studentId = ParamUtil.getLong(request, "studentId");
out.println(studentId);
Student student = null;
 
    try {
        student = StudentLocalServiceUtil.fetchStudent(481131658);
    } catch (Exception e) {
    	e.printStackTrace();
        out.println("Student not found.");
    }
%>
 
<c:if test="<%= student != null %>">
    <h2>Student Details</h2>
    <p><strong>Name:</strong> <%= student.getName() %></p>
    <p><strong>Email:</strong> <%= student.getEmail() %></p>
</c:if>