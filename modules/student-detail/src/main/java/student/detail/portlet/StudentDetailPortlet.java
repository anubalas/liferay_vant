package student.detail.portlet;

import student.detail.constants.StudentDetailPortletKeys;

import com.liferay.portal.kernel.portlet.bridges.mvc.MVCPortlet;
import com.liferay.portal.kernel.util.ParamUtil;
import com.student.service.model.Student;
import com.student.service.service.StudentLocalServiceUtil;

import java.io.IOException;

import javax.portlet.Portlet;
import javax.portlet.PortletException;
import javax.portlet.RenderRequest;
import javax.portlet.RenderResponse;

import org.osgi.service.component.annotations.Component;

/**
 * @author usethi
 */
@Component(
	property = {
		"com.liferay.portlet.display-category=category.sample",
		"com.liferay.portlet.header-portlet-css=/css/main.css",
		"com.liferay.portlet.instanceable=true",
		"javax.portlet.display-name=StudentDetail",
		"javax.portlet.init-param.template-path=/",
		"javax.portlet.init-param.view-template=/view.jsp",
		"javax.portlet.name=" + StudentDetailPortletKeys.STUDENTDETAIL,
		"javax.portlet.resource-bundle=content.Language",
		"javax.portlet.security-role-ref=power-user,user",
		"javax.portlet.public-render-parameter=studentId"
	},
	service = Portlet.class
)
public class StudentDetailPortlet extends MVCPortlet {
	
	@Override
	public void doView(RenderRequest renderRequest, RenderResponse renderResponse)
	        throws IOException, PortletException {
	 
	    long studentId = ParamUtil.getLong(renderRequest, "studentId");
	    renderRequest.setAttribute("studentId", studentId);
	 
	    super.doView(renderRequest, renderResponse);
	}
}