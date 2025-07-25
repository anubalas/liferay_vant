package com.student.portlet;

import java.io.IOException;
import java.util.Random;

import javax.portlet.ActionRequest;
import javax.portlet.ActionResponse;
import javax.portlet.Portlet;
import javax.portlet.PortletException;

import org.osgi.service.component.annotations.Component;

import com.liferay.portal.kernel.portlet.bridges.mvc.MVCPortlet;
import com.liferay.portal.kernel.util.ParamUtil;
import com.student.service.model.Student;
import com.student.service.service.StudentLocalServiceUtil;

/**
 * @author usethi
 */
@Component(immediate = true, property = { "com.liferay.portlet.display-category=category.sample",
		"javax.portlet.display-name=Student Form", "javax.portlet.init-param.template-path=/",
		"javax.portlet.init-param.view-template=/view.jsp", "javax.portlet.name=student_form_portlet",
		"javax.portlet.resource-bundle=content.Language",
		"javax.portlet.security-role-ref=power-user,user",
		"javax.portlet.public-render-parameter=studentId"}, service = Portlet.class)
public class StudentFormPortlet extends MVCPortlet {

	public void addStudent(ActionRequest request, ActionResponse response) throws IOException, PortletException {
		String name = ParamUtil.getString(request, "name");
		String email = ParamUtil.getString(request, "email");
		Student student = StudentLocalServiceUtil.createStudent(new Random().nextInt());
		student.setName(name);
		student.setEmail(email);
		StudentLocalServiceUtil.addStudent(student);
	}

	public void deleteStudent(ActionRequest request, ActionResponse response) throws IOException, PortletException {
		long studentId = ParamUtil.getLong(request, "studentId");
		try {
			StudentLocalServiceUtil.deleteStudent(studentId);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void updateStudent(ActionRequest request, ActionResponse response) throws IOException, PortletException {
		long studentId = ParamUtil.getLong(request, "studentId");
		String name = ParamUtil.getString(request, "name");
		String email = ParamUtil.getString(request, "email");
		try {
			Student student = StudentLocalServiceUtil.getStudent(studentId);
			student.setName(name);
			student.setEmail(email);
			StudentLocalServiceUtil.updateStudent(student);
		} catch (Exception e) {
			e.printStackTrace();
		}
		response.setRenderParameter("mvcPath", "/view.jsp");
	}
}