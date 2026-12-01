using BigExcelCreator.ClassAttributes;

public class Employee
{
    [ExcelConditionalFormatFormula("RED", "F2<6100")]
    public decimal Salary { get; set; }
}
