using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public enum PromotionStatus
{
    Pending,
    Approved
}

public class Employee
{
    [ExcelColumnType(CellDataType.EnumText)]
    public PromotionStatus Promotion { get; set; }
}
